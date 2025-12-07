"use client"

/**
 * ============================================================================
 * IOTA CONTRACT INTEGRATION HOOK
 * ============================================================================
 * 
 * This hook contains ALL the contract interaction logic.
 * 
 * To customize your dApp, modify the configuration section below.
 * 
 * ============================================================================
 */

import { useState, useEffect } from "react"
import {
  useCurrentAccount,
  useIotaClient,
  useSignAndExecuteTransaction,
  useIotaClientQuery,
} from "@iota/dapp-kit"
import { Transaction } from "@iota/iota-sdk/transactions"
import { useNetworkVariable } from "@/lib/config"
import type { IotaObjectData } from "@iota/iota-sdk/client"

// ============================================================================
// CONTRACT CONFIGURATION
// ============================================================================
// Change these values to match your Move contract

export const CONTRACT_MODULE = "contract" // Your Move module name
export const CONTRACT_METHODS = {
  CREATE: "create",
  CREATE_LOTTERY_AND_TICKET: "create_lottery_and_ticket",
  CREATE_TICKET: "create_ticket",
  CHECK_AND_CLAIM: "check_and_claim",
  ADD_TO_PRIZE_POOL: "add_to_prize_pool",
  SET_WINNING_NUMBER: "set_winning_number",
  GET_INFO: "get_info",
  WITHDRAW_PRIZE_POOL: "withdraw_prize_pool",
} as const

// ============================================================================
// DATA EXTRACTION
// ============================================================================
// Modify this to extract data from your contract's object structure

function getObjectFields(data: IotaObjectData): { 
  winning_number: number; 
  owner: string;
  prize_pool: string;
  total_plays: number;
  total_wins: number;
} | null {
  if (data.content?.dataType !== "moveObject") {
    console.log("Data is not a moveObject:", data.content?.dataType)
    return null
  }
  
  const fields = data.content.fields as any
  if (!fields) {
    console.log("No fields found in object data")
    return null
  }
  
  // Log the actual structure for debugging
  console.log("Object fields structure:", JSON.stringify(fields, null, 2))
  
  // Extract winning_number
  let winning_number: number
  if (typeof fields.winning_number === "string") {
    winning_number = parseInt(fields.winning_number, 10)
    if (isNaN(winning_number)) {
      console.log("winning_number is not a valid number:", fields.winning_number)
      return null
    }
  } else if (typeof fields.winning_number === "number") {
    winning_number = fields.winning_number
  } else {
    console.log("winning_number is not a number or string:", typeof fields.winning_number)
    return null
  }
  
  // Extract total_plays
  let total_plays: number
  if (typeof fields.total_plays === "string") {
    total_plays = parseInt(fields.total_plays, 10)
    if (isNaN(total_plays)) total_plays = 0
  } else if (typeof fields.total_plays === "number") {
    total_plays = fields.total_plays
  } else {
    total_plays = 0
  }
  
  // Extract total_wins
  let total_wins: number
  if (typeof fields.total_wins === "string") {
    total_wins = parseInt(fields.total_wins, 10)
    if (isNaN(total_wins)) total_wins = 0
  } else if (typeof fields.total_wins === "number") {
    total_wins = fields.total_wins
  } else {
    total_wins = 0
  }
  
  // Handle owner - convert to string
  if (!fields.owner) {
    console.log("Owner field is missing")
    return null
  }
  
  const owner = String(fields.owner)
  
  // Handle prize_pool - it's a Balance object
  let prize_pool = "0"
  if (fields.prize_pool && typeof fields.prize_pool === "object") {
    prize_pool = String(fields.prize_pool.value || "0")
  }
  
  return {
    winning_number,
    owner,
    prize_pool,
    total_plays,
    total_wins,
  }
}

// ============================================================================
// MAIN HOOK
// ============================================================================

export interface ContractData {
  winning_number: number
  owner: string
  prize_pool: string
  total_plays: number
  total_wins: number
}

export interface ContractState {
  isLoading: boolean
  isPending: boolean
  isConfirming: boolean
  isConfirmed: boolean
  hash: string | undefined
  error: Error | null
}

export interface ContractActions {
  createObject: (winningNumber: number) => Promise<void>
  createTicket: (playerNumber: number) => Promise<string | undefined>
  createLotteryAndTicket: (winningNumber: number, playerNumber: number) => Promise<{lotteryId?: string, ticketId?: string}>
  checkAndClaim: (ticketId: string) => Promise<void>
  setWinningNumber: (newNumber: number) => Promise<void>
  clearObject: () => void
}

export const useContract = () => {
  const currentAccount = useCurrentAccount()
  const address = currentAccount?.address
  const packageId = useNetworkVariable("packageId")
  const iotaClient = useIotaClient()
  const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction()
  const [objectId, setObjectId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hash, setHash] = useState<string | undefined>()
  const [transactionError, setTransactionError] = useState<Error | null>(null)

  // Load object ID from URL hash
  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.slice(1)
      if (hash) setObjectId(hash)
    }
  }, [])

  // Fetch object data
  const { data, isPending: isFetching, error: queryError, refetch } = useIotaClientQuery(
    "getObject",
    {
      id: objectId!,
      options: { showContent: true, showOwner: true },
    },
    {
      enabled: !!objectId,
    }
  )

  // Auto clear objectId if fetch fails (object not found)
  useEffect(() => {
    if (queryError && objectId) {
      console.log("Object not found, clearing objectId:", objectId)
      setObjectId(null)
      if (typeof window !== "undefined") {
        window.location.hash = ""
      }
    }
  }, [queryError, objectId])

  // Extract fields
  const fields = data?.data ? getObjectFields(data.data) : null
  const isOwner = fields?.owner.toLowerCase() === address?.toLowerCase()
  
  // Check if object exists but data extraction failed
  const objectExists = !!data?.data
  const hasValidData = !!fields

  // Create lottery and ticket in one transaction
  const createLotteryAndTicket = async (winningNumber: number, playerNumber: number): Promise<{lotteryId?: string, ticketId?: string}> => {
    if (!packageId) return {}
    
    // Validate numbers
    if (winningNumber < 100000 || winningNumber > 999999) {
      setTransactionError(new Error("Winning number must be 6 digits"))
      return {}
    }
    if (playerNumber < 100000 || playerNumber > 999999) {
      setTransactionError(new Error("Player number must be 6 digits"))
      return {}
    }

    return new Promise((resolve, reject) => {
      try {
        setIsLoading(true)
        setTransactionError(null)
        const tx = new Transaction()
        
        // Call create_lottery_and_ticket - creates both lottery and ticket in one call
        tx.moveCall({
          arguments: [tx.pure.u64(winningNumber), tx.pure.u64(playerNumber)],
          target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CREATE_LOTTERY_AND_TICKET}`,
        })

        signAndExecute(
          { transaction: tx },
          {
            onSuccess: async ({ digest }) => {
              setHash(digest)
              try {
                const { effects, objectChanges } = await iotaClient.waitForTransaction({
                  digest,
                  options: { showEffects: true, showObjectChanges: true },
                })
                
                // Get lottery ID
                const lotteryId = effects?.created?.[0]?.reference?.objectId
                if (lotteryId) {
                  setObjectId(lotteryId)
                  if (typeof window !== "undefined") {
                    window.location.hash = lotteryId
                  }
                }
                
                // Get ticket ID
                let ticketId: string | undefined
                if (objectChanges) {
                  const createdTicket = objectChanges.find((change: any) =>
                    change.type === 'created' &&
                    change.objectType?.includes('LotteryTicket')
                  )
                  ticketId = (createdTicket as any)?.objectId
                }
                
                await refetch()
                setIsLoading(false)
                resolve({ lotteryId, ticketId })
              } catch (waitError) {
                console.error("Error waiting for transaction:", waitError)
                setIsLoading(false)
                reject(waitError)
              }
            },
            onError: (err) => {
              const error = err instanceof Error ? err : new Error(String(err))
              setTransactionError(error)
              setIsLoading(false)
              reject(error)
            },
          }
        )
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error))
        setTransactionError(err)
        setIsLoading(false)
        reject(err)
      }
    })
  }

  // Create object
  const createObject = async (winningNumber: number) => {
    if (!packageId) return
    
    // Validate winning number
    if (winningNumber < 100000 || winningNumber > 999999) {
      setTransactionError(new Error("Winning number must be 6 digits (100000-999999)"))
      return
    }

    try {
      setIsLoading(true)
      setTransactionError(null)
      setHash(undefined)
      const tx = new Transaction()
      tx.moveCall({
        arguments: [tx.pure.u64(winningNumber)],
        target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CREATE}`,
      })

      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            try {
              const { effects } = await iotaClient.waitForTransaction({
                digest,
                options: { showEffects: true },
              })
              const newObjectId = effects?.created?.[0]?.reference?.objectId
              if (newObjectId) {
                setObjectId(newObjectId)
                if (typeof window !== "undefined") {
                  window.location.hash = newObjectId
                }
                // Reset loading - the query will handle its own loading state
                setIsLoading(false)
              } else {
                setIsLoading(false)
                console.warn("No object ID found in transaction effects")
              }
            } catch (waitError) {
              console.error("Error waiting for transaction:", waitError)
              setIsLoading(false)
            }
          },
          onError: (err) => {
            const error = err instanceof Error ? err : new Error(String(err))
            setTransactionError(error)
            console.error("Error:", err)
            setIsLoading(false)
          },
        }
      )
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      setTransactionError(error)
      console.error("Error creating object:", err)
      setIsLoading(false)
    }
  }

  // Create ticket
  const createTicket = async (playerNumber: number): Promise<string | undefined> => {
    if (!objectId || !packageId) return undefined
    
    // Validate player number
    if (playerNumber < 100000 || playerNumber > 999999) {
      setTransactionError(new Error("Number must be 6 digits (100000-999999)"))
      return undefined
    }

    return new Promise((resolve, reject) => {
      try {
        setIsLoading(true)
        setTransactionError(null)
        const tx = new Transaction()
        tx.moveCall({
          arguments: [tx.object(objectId), tx.pure.u64(playerNumber)],
          target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CREATE_TICKET}`,
        })

        signAndExecute(
          { transaction: tx },
          {
            onSuccess: async ({ digest }) => {
              setHash(digest)
              try {
                const { effects, objectChanges } = await iotaClient.waitForTransaction({
                  digest,
                  options: { showEffects: true, showObjectChanges: true },
                })
                
                console.log("=== CREATE TICKET RESPONSE ===")
                console.log("objectChanges:", JSON.stringify(objectChanges, null, 2))
                
                // Find the created ticket object
                let ticketId: string | undefined
                if (objectChanges) {
                  console.log("Searching for created ticket...")
                  const createdTicket = objectChanges.find((change: any) => {
                    console.log("Change:", change.type, change.objectType)
                    return change.type === 'created' &&
                      change.objectType?.includes('LotteryTicket')
                  })
                  console.log("Found ticket:", createdTicket)
                  ticketId = (createdTicket as any)?.objectId
                  console.log("Ticket ID:", ticketId)
                }
                
                await refetch()
                setIsLoading(false)
                resolve(ticketId)
              } catch (waitError) {
                console.error("Error waiting for transaction:", waitError)
                setIsLoading(false)
                reject(waitError)
              }
            },
            onError: (err) => {
              const error = err instanceof Error ? err : new Error(String(err))
              setTransactionError(error)
              console.error("Error:", err)
              setIsLoading(false)
              reject(error)
            },
          }
        )
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err))
        setTransactionError(error)
        console.error("Error creating ticket:", err)
        setIsLoading(false)
        reject(error)
      }
    })
  }

  // Check and claim prize
  const checkAndClaim = async (ticketId: string) => {
    if (!objectId || !packageId) return

    try {
      setIsLoading(true)
      setTransactionError(null)
      const tx = new Transaction()
      tx.moveCall({
        arguments: [tx.object(objectId), tx.object(ticketId)],
        target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CHECK_AND_CLAIM}`,
      })

      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            await iotaClient.waitForTransaction({ digest })
            await refetch()
            setIsLoading(false)
          },
          onError: (err) => {
            const error = err instanceof Error ? err : new Error(String(err))
            setTransactionError(error)
            console.error("Error:", err)
            setIsLoading(false)
          },
        }
      )
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      setTransactionError(error)
      console.error("Error checking ticket:", err)
      setIsLoading(false)
    }
  }

  // Set winning number (owner only)
  const setWinningNumber = async (newNumber: number) => {
    if (!objectId || !packageId) return
    
    // Validate new number
    if (newNumber < 100000 || newNumber > 999999) {
      setTransactionError(new Error("Winning number must be 6 digits (100000-999999)"))
      return
    }

    try {
      setIsLoading(true)
      setTransactionError(null)
      const tx = new Transaction()
      tx.moveCall({
        arguments: [tx.object(objectId), tx.pure.u64(newNumber)],
        target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.SET_WINNING_NUMBER}`,
      })

      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            await iotaClient.waitForTransaction({ digest })
            await refetch()
            setIsLoading(false)
          },
          onError: (err) => {
            const error = err instanceof Error ? err : new Error(String(err))
            setTransactionError(error)
            console.error("Error:", err)
            setIsLoading(false)
          },
        }
      )
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      setTransactionError(error)
      console.error("Error setting winning number:", err)
      setIsLoading(false)
    }
  }

  const contractData: ContractData | null = fields
    ? {
        winning_number: fields.winning_number,
        owner: fields.owner,
        prize_pool: fields.prize_pool,
        total_plays: fields.total_plays,
        total_wins: fields.total_wins,
      }
    : null

  const clearObject = () => {
    setObjectId(null)
    setTransactionError(null)
    if (typeof window !== "undefined") {
      window.location.hash = ""
    }
  }

  const actions: ContractActions = {
    createObject,
    createTicket,
    createLotteryAndTicket,
    checkAndClaim,
    setWinningNumber,
    clearObject,
  }

  const contractState: ContractState = {
    isLoading: isLoading || isPending || (!!objectId && isFetching),
    isPending,
    isConfirming: false,
    isConfirmed: !!hash && !isLoading && !isPending,
    hash,
    error: queryError || transactionError,
  }

  return {
    data: contractData,
    actions,
    state: contractState,
    objectId,
    isOwner,
    objectExists,
    hasValidData,
  }
}

