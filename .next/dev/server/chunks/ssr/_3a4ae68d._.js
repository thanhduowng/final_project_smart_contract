module.exports = [
"[project]/components/Wallet-connect.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WalletConnect",
    ()=>WalletConnect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@iota/dapp-kit/dist/esm/index.js [app-ssr] (ecmascript)");
"use client";
;
;
function WalletConnect() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            padding: "1rem",
            display: "flex",
            justifyContent: "flex-end"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ConnectButton"], {}, void 0, false, {
            fileName: "[project]/components/Wallet-connect.tsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Wallet-connect.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/hooks/useContract.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CONTRACT_METHODS",
    ()=>CONTRACT_METHODS,
    "CONTRACT_MODULE",
    ()=>CONTRACT_MODULE,
    "useContract",
    ()=>useContract
]);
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@iota/dapp-kit/dist/esm/index.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$iota$2d$sdk$2f$dist$2f$esm$2f$transactions$2f$Transaction$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@iota/iota-sdk/dist/esm/transactions/Transaction.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const CONTRACT_MODULE = "contract" // Your Move module name
;
const CONTRACT_METHODS = {
    CREATE: "create",
    CREATE_LOTTERY_AND_TICKET: "create_lottery_and_ticket",
    CREATE_TICKET: "create_ticket",
    CHECK_AND_CLAIM: "check_and_claim",
    ADD_TO_PRIZE_POOL: "add_to_prize_pool",
    SET_WINNING_NUMBER: "set_winning_number",
    GET_INFO: "get_info",
    WITHDRAW_PRIZE_POOL: "withdraw_prize_pool"
};
// ============================================================================
// DATA EXTRACTION
// ============================================================================
// Modify this to extract data from your contract's object structure
function getObjectFields(data) {
    if (data.content?.dataType !== "moveObject") {
        console.log("Data is not a moveObject:", data.content?.dataType);
        return null;
    }
    const fields = data.content.fields;
    if (!fields) {
        console.log("No fields found in object data");
        return null;
    }
    // Log the actual structure for debugging
    console.log("Object fields structure:", JSON.stringify(fields, null, 2));
    // Extract winning_number
    let winning_number;
    if (typeof fields.winning_number === "string") {
        winning_number = parseInt(fields.winning_number, 10);
        if (isNaN(winning_number)) {
            console.log("winning_number is not a valid number:", fields.winning_number);
            return null;
        }
    } else if (typeof fields.winning_number === "number") {
        winning_number = fields.winning_number;
    } else {
        console.log("winning_number is not a number or string:", typeof fields.winning_number);
        return null;
    }
    // Extract total_plays
    let total_plays;
    if (typeof fields.total_plays === "string") {
        total_plays = parseInt(fields.total_plays, 10);
        if (isNaN(total_plays)) total_plays = 0;
    } else if (typeof fields.total_plays === "number") {
        total_plays = fields.total_plays;
    } else {
        total_plays = 0;
    }
    // Extract total_wins
    let total_wins;
    if (typeof fields.total_wins === "string") {
        total_wins = parseInt(fields.total_wins, 10);
        if (isNaN(total_wins)) total_wins = 0;
    } else if (typeof fields.total_wins === "number") {
        total_wins = fields.total_wins;
    } else {
        total_wins = 0;
    }
    // Handle owner - convert to string
    if (!fields.owner) {
        console.log("Owner field is missing");
        return null;
    }
    const owner = String(fields.owner);
    // Handle prize_pool - it's a Balance object
    let prize_pool = "0";
    if (fields.prize_pool && typeof fields.prize_pool === "object") {
        prize_pool = String(fields.prize_pool.value || "0");
    }
    return {
        winning_number,
        owner,
        prize_pool,
        total_plays,
        total_wins
    };
}
const useContract = ()=>{
    const currentAccount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCurrentAccount"])();
    const address = currentAccount?.address;
    const packageId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useNetworkVariable"])("packageId");
    const iotaClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useIotaClient"])();
    const { mutate: signAndExecute, isPending } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSignAndExecuteTransaction"])();
    const [objectId, setObjectId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hash, setHash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])();
    const [transactionError, setTransactionError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Load object ID from URL hash
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }, []);
    // Fetch object data
    const { data, isPending: isFetching, error: queryError, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useIotaClientQuery"])("getObject", {
        id: objectId,
        options: {
            showContent: true,
            showOwner: true
        }
    }, {
        enabled: !!objectId
    });
    // Auto clear objectId if fetch fails (object not found)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (queryError && objectId) {
            console.log("Object not found, clearing objectId:", objectId);
            setObjectId(null);
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
        }
    }, [
        queryError,
        objectId
    ]);
    // Extract fields
    const fields = data?.data ? getObjectFields(data.data) : null;
    const isOwner = fields?.owner.toLowerCase() === address?.toLowerCase();
    // Check if object exists but data extraction failed
    const objectExists = !!data?.data;
    const hasValidData = !!fields;
    // Create lottery and ticket in one transaction
    const createLotteryAndTicket = async (winningNumber, playerNumber)=>{
        if (!packageId) return {};
        // Validate numbers
        if (winningNumber < 100000 || winningNumber > 999999) {
            setTransactionError(new Error("Winning number must be 6 digits"));
            return {};
        }
        if (playerNumber < 100000 || playerNumber > 999999) {
            setTransactionError(new Error("Player number must be 6 digits"));
            return {};
        }
        return new Promise((resolve, reject)=>{
            try {
                setIsLoading(true);
                setTransactionError(null);
                const tx = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$iota$2d$sdk$2f$dist$2f$esm$2f$transactions$2f$Transaction$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Transaction"]();
                // Call create_lottery_and_ticket - creates both lottery and ticket in one call
                tx.moveCall({
                    arguments: [
                        tx.pure.u64(winningNumber),
                        tx.pure.u64(playerNumber)
                    ],
                    target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CREATE_LOTTERY_AND_TICKET}`
                });
                signAndExecute({
                    transaction: tx
                }, {
                    onSuccess: async ({ digest })=>{
                        setHash(digest);
                        try {
                            const { effects, objectChanges } = await iotaClient.waitForTransaction({
                                digest,
                                options: {
                                    showEffects: true,
                                    showObjectChanges: true
                                }
                            });
                            // Get lottery ID
                            const lotteryId = effects?.created?.[0]?.reference?.objectId;
                            if (lotteryId) {
                                setObjectId(lotteryId);
                                if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                                ;
                            }
                            // Get ticket ID
                            let ticketId;
                            if (objectChanges) {
                                const createdTicket = objectChanges.find((change)=>change.type === 'created' && change.objectType?.includes('LotteryTicket'));
                                ticketId = createdTicket?.objectId;
                            }
                            await refetch();
                            setIsLoading(false);
                            resolve({
                                lotteryId,
                                ticketId
                            });
                        } catch (waitError) {
                            console.error("Error waiting for transaction:", waitError);
                            setIsLoading(false);
                            reject(waitError);
                        }
                    },
                    onError: (err)=>{
                        const error = err instanceof Error ? err : new Error(String(err));
                        setTransactionError(error);
                        setIsLoading(false);
                        reject(error);
                    }
                });
            } catch (error) {
                const err = error instanceof Error ? error : new Error(String(error));
                setTransactionError(err);
                setIsLoading(false);
                reject(err);
            }
        });
    };
    // Create object
    const createObject = async (winningNumber)=>{
        if (!packageId) return;
        // Validate winning number
        if (winningNumber < 100000 || winningNumber > 999999) {
            setTransactionError(new Error("Winning number must be 6 digits (100000-999999)"));
            return;
        }
        try {
            setIsLoading(true);
            setTransactionError(null);
            setHash(undefined);
            const tx = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$iota$2d$sdk$2f$dist$2f$esm$2f$transactions$2f$Transaction$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Transaction"]();
            tx.moveCall({
                arguments: [
                    tx.pure.u64(winningNumber)
                ],
                target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CREATE}`
            });
            signAndExecute({
                transaction: tx
            }, {
                onSuccess: async ({ digest })=>{
                    setHash(digest);
                    try {
                        const { effects } = await iotaClient.waitForTransaction({
                            digest,
                            options: {
                                showEffects: true
                            }
                        });
                        const newObjectId = effects?.created?.[0]?.reference?.objectId;
                        if (newObjectId) {
                            setObjectId(newObjectId);
                            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                            ;
                            // Reset loading - the query will handle its own loading state
                            setIsLoading(false);
                        } else {
                            setIsLoading(false);
                            console.warn("No object ID found in transaction effects");
                        }
                    } catch (waitError) {
                        console.error("Error waiting for transaction:", waitError);
                        setIsLoading(false);
                    }
                },
                onError: (err)=>{
                    const error = err instanceof Error ? err : new Error(String(err));
                    setTransactionError(error);
                    console.error("Error:", err);
                    setIsLoading(false);
                }
            });
        } catch (err) {
            const error = err instanceof Error ? err : new Error(String(err));
            setTransactionError(error);
            console.error("Error creating object:", err);
            setIsLoading(false);
        }
    };
    // Create ticket
    const createTicket = async (playerNumber)=>{
        if (!objectId || !packageId) return undefined;
        // Validate player number
        if (playerNumber < 100000 || playerNumber > 999999) {
            setTransactionError(new Error("Number must be 6 digits (100000-999999)"));
            return undefined;
        }
        return new Promise((resolve, reject)=>{
            try {
                setIsLoading(true);
                setTransactionError(null);
                const tx = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$iota$2d$sdk$2f$dist$2f$esm$2f$transactions$2f$Transaction$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Transaction"]();
                tx.moveCall({
                    arguments: [
                        tx.object(objectId),
                        tx.pure.u64(playerNumber)
                    ],
                    target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CREATE_TICKET}`
                });
                signAndExecute({
                    transaction: tx
                }, {
                    onSuccess: async ({ digest })=>{
                        setHash(digest);
                        try {
                            const { effects, objectChanges } = await iotaClient.waitForTransaction({
                                digest,
                                options: {
                                    showEffects: true,
                                    showObjectChanges: true
                                }
                            });
                            console.log("=== CREATE TICKET RESPONSE ===");
                            console.log("objectChanges:", JSON.stringify(objectChanges, null, 2));
                            // Find the created ticket object
                            let ticketId;
                            if (objectChanges) {
                                console.log("Searching for created ticket...");
                                const createdTicket = objectChanges.find((change)=>{
                                    console.log("Change:", change.type, change.objectType);
                                    return change.type === 'created' && change.objectType?.includes('LotteryTicket');
                                });
                                console.log("Found ticket:", createdTicket);
                                ticketId = createdTicket?.objectId;
                                console.log("Ticket ID:", ticketId);
                            }
                            await refetch();
                            setIsLoading(false);
                            resolve(ticketId);
                        } catch (waitError) {
                            console.error("Error waiting for transaction:", waitError);
                            setIsLoading(false);
                            reject(waitError);
                        }
                    },
                    onError: (err)=>{
                        const error = err instanceof Error ? err : new Error(String(err));
                        setTransactionError(error);
                        console.error("Error:", err);
                        setIsLoading(false);
                        reject(error);
                    }
                });
            } catch (err) {
                const error = err instanceof Error ? err : new Error(String(err));
                setTransactionError(error);
                console.error("Error creating ticket:", err);
                setIsLoading(false);
                reject(error);
            }
        });
    };
    // Check and claim prize
    const checkAndClaim = async (ticketId)=>{
        if (!objectId || !packageId) return;
        try {
            setIsLoading(true);
            setTransactionError(null);
            const tx = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$iota$2d$sdk$2f$dist$2f$esm$2f$transactions$2f$Transaction$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Transaction"]();
            tx.moveCall({
                arguments: [
                    tx.object(objectId),
                    tx.object(ticketId)
                ],
                target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CHECK_AND_CLAIM}`
            });
            signAndExecute({
                transaction: tx
            }, {
                onSuccess: async ({ digest })=>{
                    setHash(digest);
                    await iotaClient.waitForTransaction({
                        digest
                    });
                    await refetch();
                    setIsLoading(false);
                },
                onError: (err)=>{
                    const error = err instanceof Error ? err : new Error(String(err));
                    setTransactionError(error);
                    console.error("Error:", err);
                    setIsLoading(false);
                }
            });
        } catch (err) {
            const error = err instanceof Error ? err : new Error(String(err));
            setTransactionError(error);
            console.error("Error checking ticket:", err);
            setIsLoading(false);
        }
    };
    // Set winning number (owner only)
    const setWinningNumber = async (newNumber)=>{
        if (!objectId || !packageId) return;
        // Validate new number
        if (newNumber < 100000 || newNumber > 999999) {
            setTransactionError(new Error("Winning number must be 6 digits (100000-999999)"));
            return;
        }
        try {
            setIsLoading(true);
            setTransactionError(null);
            const tx = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$iota$2d$sdk$2f$dist$2f$esm$2f$transactions$2f$Transaction$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Transaction"]();
            tx.moveCall({
                arguments: [
                    tx.object(objectId),
                    tx.pure.u64(newNumber)
                ],
                target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.SET_WINNING_NUMBER}`
            });
            signAndExecute({
                transaction: tx
            }, {
                onSuccess: async ({ digest })=>{
                    setHash(digest);
                    await iotaClient.waitForTransaction({
                        digest
                    });
                    await refetch();
                    setIsLoading(false);
                },
                onError: (err)=>{
                    const error = err instanceof Error ? err : new Error(String(err));
                    setTransactionError(error);
                    console.error("Error:", err);
                    setIsLoading(false);
                }
            });
        } catch (err) {
            const error = err instanceof Error ? err : new Error(String(err));
            setTransactionError(error);
            console.error("Error setting winning number:", err);
            setIsLoading(false);
        }
    };
    const contractData = fields ? {
        winning_number: fields.winning_number,
        owner: fields.owner,
        prize_pool: fields.prize_pool,
        total_plays: fields.total_plays,
        total_wins: fields.total_wins
    } : null;
    const clearObject = ()=>{
        setObjectId(null);
        setTransactionError(null);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    };
    const actions = {
        createObject,
        createTicket,
        createLotteryAndTicket,
        checkAndClaim,
        setWinningNumber,
        clearObject
    };
    const contractState = {
        isLoading: isLoading || isPending || !!objectId && isFetching,
        isPending,
        isConfirming: false,
        isConfirmed: !!hash && !isLoading && !isPending,
        hash,
        error: queryError || transactionError
    };
    return {
        data: contractData,
        actions,
        state: contractState,
        objectId,
        isOwner,
        objectExists,
        hasValidData
    };
};
}),
"[project]/components/LotteryGame.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LotteryGame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useContract$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/useContract.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@iota/dapp-kit/dist/esm/index.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function LotteryGame() {
    const currentAccount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$iota$2f$dapp$2d$kit$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCurrentAccount"])();
    const { actions, state, objectId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useContract$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContract"])();
    const [digits, setDigits] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        "",
        "",
        "",
        "",
        "",
        ""
    ]);
    const [myTickets, setMyTickets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [checkingTicketId, setCheckingTicketId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showForm, setShowForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentWinningNumber, setCurrentWinningNumber] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const getPrizeName = (matching)=>{
        if (matching === 6) return "🏆 Giải Đặc Biệt";
        if (matching === 5) return "🥇 Giải Nhất";
        if (matching === 4) return "🥈 Giải Nhì";
        if (matching === 3) return "🥉 Giải Ba";
        if (matching === 2) return "🎁 Giải Khuyến Khích";
        return "Không trúng";
    };
    const getPrizePercentage = (matching)=>{
        if (matching === 6) return 50;
        if (matching === 5) return 30;
        if (matching === 4) return 15;
        if (matching === 3) return 10;
        if (matching === 2) return 5;
        return 0;
    };
    const countMatchingDigits = (playerNum, winningNum)=>{
        const playerStr = playerNum.padStart(6, '0');
        const winningStr = winningNum.toString().padStart(6, '0');
        let count = 0;
        // Count from right to left
        for(let i = 5; i >= 0; i--){
            if (playerStr[i] === winningStr[i]) {
                count++;
            } else {
                break; // Stop if not matching
            }
        }
        return count;
    };
    const handleStartGame = ()=>{
        // Clear old lottery object khi bắt đầu game mới
        actions.clearObject();
        // Random số winning và hiển thị cho test
        //const winningNumber = Math.floor(Math.random() * 900000) + 100000
        const winningNumber = 772618;
        setCurrentWinningNumber(winningNumber);
        setShowForm(true);
        setMyTickets([]); // Clear old tickets
    };
    const handleDigitChange = (index, value)=>{
        if (value.length <= 1 && /^\d*$/.test(value)) {
            const newDigits = [
                ...digits
            ];
            newDigits[index] = value;
            setDigits(newDigits);
            // Auto focus next input
            if (value && index < 5) {
                const nextInput = document.getElementById(`digit-${index + 1}`);
                nextInput?.focus();
            }
        }
    };
    const handleKeyDown = (index, e)=>{
        if (e.key === 'Backspace' && !digits[index] && index > 0) {
            const prevInput = document.getElementById(`digit-${index - 1}`);
            prevInput?.focus();
        }
    };
    const handlePlay = async ()=>{
        const playerNumber = digits.join("");
        const number = parseInt(playerNumber);
        if (playerNumber.length !== 6 || isNaN(number)) {
            alert("❌ Vui lòng nhập đủ 6 chữ số");
            return;
        }
        if (!currentWinningNumber) {
            alert("❌ Lỗi: Không có số winning");
            return;
        }
        try {
            console.log("🎫 Tạo vé số...");
            console.log("🎰 Số winning:", currentWinningNumber);
            console.log("🎯 Object ID hiện tại:", objectId);
            let ticketId;
            // Nếu chưa có lottery, tạo mới (lần đầu tiên)
            if (!objectId) {
                console.log("📝 Tạo lottery + ticket lần đầu...");
                const result = await actions.createLotteryAndTicket(currentWinningNumber, number);
                console.log("✅ Kết quả:", result);
                ticketId = result.ticketId;
            } else {
                // Đã có lottery, chỉ tạo ticket mới
                console.log("🎫 Tạo ticket mới cho lottery đã có...");
                ticketId = await actions.createTicket(number);
                console.log("✅ Ticket ID:", ticketId);
            }
            if (ticketId) {
                setMyTickets((prev)=>[
                        ...prev,
                        {
                            id: ticketId,
                            number: playerNumber,
                            winningNumber: currentWinningNumber
                        }
                    ]);
                setDigits([
                    "",
                    "",
                    "",
                    "",
                    "",
                    ""
                ]);
            } else {
                console.error("❌ Không nhận được ticket ID");
                alert("⚠️ Không lấy được ticket ID. Vui lòng kiểm tra console!");
            }
        } catch (error) {
            console.error("=== LỖI TẠO VÉ ===", error);
            if (error instanceof Error && error.message.includes("rejected")) {
                alert("❌ Bạn đã từ chối giao dịch");
            } else {
                alert("❌ Lỗi: " + (error instanceof Error ? error.message : String(error)));
            }
        }
    };
    const isConnected = !!currentAccount;
    if (!isConnected) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 p-6 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-2xl w-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-white mb-6 border border-white/20",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-7xl mb-4 animate-bounce",
                                    children: "🎰"
                                }, void 0, false, {
                                    fileName: "[project]/components/LotteryGame.tsx",
                                    lineNumber: 143,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200",
                                    children: "PNK Lottery"
                                }, void 0, false, {
                                    fileName: "[project]/components/LotteryGame.tsx",
                                    lineNumber: 144,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xl text-purple-200",
                                    children: "Ích nước lợi nhà!"
                                }, void 0, false, {
                                    fileName: "[project]/components/LotteryGame.tsx",
                                    lineNumber: 147,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 142,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/LotteryGame.tsx",
                        lineNumber: 141,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-yellow-400/90 backdrop-blur-sm border-l-4 border-yellow-600 p-6 rounded-2xl shadow-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-yellow-900 text-lg font-semibold mb-2",
                                children: "🔐 Vui lòng kết nối ví để sử dụng Lottery Game"
                            }, void 0, false, {
                                fileName: "[project]/components/LotteryGame.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-yellow-800 text-sm",
                                children: 'Bấm nút "Connect Wallet" ở góc trên bên phải để bắt đầu'
                            }, void 0, false, {
                                fileName: "[project]/components/LotteryGame.tsx",
                                lineNumber: 156,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LotteryGame.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LotteryGame.tsx",
                lineNumber: 140,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/LotteryGame.tsx",
            lineNumber: 139,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 p-6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-4xl mx-auto space-y-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-white border border-white/20",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-6xl mb-4 animate-pulse",
                                children: "🎰"
                            }, void 0, false, {
                                fileName: "[project]/components/LotteryGame.tsx",
                                lineNumber: 171,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200",
                                children: "PNK Lottery"
                            }, void 0, false, {
                                fileName: "[project]/components/LotteryGame.tsx",
                                lineNumber: 172,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg text-purple-200",
                                children: "Chơi vui, trúng lớn - Ích nước lợi nhà!"
                            }, void 0, false, {
                                fileName: "[project]/components/LotteryGame.tsx",
                                lineNumber: 175,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LotteryGame.tsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/LotteryGame.tsx",
                    lineNumber: 169,
                    columnNumber: 9
                }, this),
                state.error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-red-500/20 backdrop-blur-sm border-l-4 border-red-400 p-4 rounded-2xl shadow-xl",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-red-100 font-medium",
                        children: [
                            "❌ Lỗi: ",
                            state.error.message
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LotteryGame.tsx",
                        lineNumber: 183,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/LotteryGame.tsx",
                    lineNumber: 182,
                    columnNumber: 11
                }, this),
                state.hash && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-green-500/20 backdrop-blur-sm border-l-4 border-green-400 p-4 rounded-2xl shadow-xl",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-green-100 font-mono text-sm break-all",
                        children: [
                            "✅ Transaction: ",
                            state.hash
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LotteryGame.tsx",
                        lineNumber: 189,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/LotteryGame.tsx",
                    lineNumber: 188,
                    columnNumber: 11
                }, this),
                !showForm ? /* Start Game Button */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 text-center transform hover:scale-105 transition-all duration-300",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-7xl mb-6 animate-bounce",
                            children: "🎮"
                        }, void 0, false, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600",
                            children: "Sẵn sàng chơi?"
                        }, void 0, false, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 199,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-600 mb-8 text-lg",
                            children: "Nhấn nút bên dưới để bắt đầu cuộc chơi!"
                        }, void 0, false, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 202,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleStartGame,
                            className: "bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:via-pink-700 hover:to-red-700 text-white font-bold py-5 px-16 rounded-full transition-all text-2xl shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1",
                            children: "🎰 Chơi Ngay"
                        }, void 0, false, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 205,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/LotteryGame.tsx",
                    lineNumber: 197,
                    columnNumber: 9
                }, this) : myTickets.length === 0 ? /* Create Ticket Form */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600",
                            children: "🎫 Nhập Số Tham Gia"
                        }, void 0, false, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 215,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-xl font-medium text-gray-700 mb-6 text-center",
                                            children: "Nhập 6 chữ số may mắn"
                                        }, void 0, false, {
                                            fileName: "[project]/components/LotteryGame.tsx",
                                            lineNumber: 221,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-center gap-3",
                                            children: digits.map((digit, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    id: `digit-${index}`,
                                                    type: "text",
                                                    inputMode: "numeric",
                                                    maxLength: 1,
                                                    value: digit,
                                                    onChange: (e)=>handleDigitChange(index, e.target.value),
                                                    onKeyDown: (e)=>handleKeyDown(index, e),
                                                    className: "w-16 h-20 text-center text-3xl font-bold text-purple-700 bg-gradient-to-br from-purple-50 to-pink-50 border-3 border-purple-300 rounded-2xl focus:ring-4 focus:ring-purple-400 focus:border-purple-500 shadow-lg transform hover:scale-110 transition-all duration-200"
                                                }, index, false, {
                                                    fileName: "[project]/components/LotteryGame.tsx",
                                                    lineNumber: 226,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/LotteryGame.tsx",
                                            lineNumber: 224,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/LotteryGame.tsx",
                                    lineNumber: 220,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handlePlay,
                                    disabled: state.isLoading || digits.join("").length < 6,
                                    className: "w-full bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 hover:from-green-600 hover:via-emerald-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all text-xl shadow-2xl hover:shadow-green-500/50 transform hover:-translate-y-1",
                                    children: state.isLoading ? "⏳ Đang tạo vé..." : "🎫 Tạo Vé Ngay"
                                }, void 0, false, {
                                    fileName: "[project]/components/LotteryGame.tsx",
                                    lineNumber: 240,
                                    columnNumber: 13
                                }, this),
                                digits.join("").length < 6 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-amber-600 text-center font-medium animate-pulse",
                                    children: "⚠️ Vui lòng nhập đủ 6 chữ số"
                                }, void 0, false, {
                                    fileName: "[project]/components/LotteryGame.tsx",
                                    lineNumber: 248,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-2xl p-4 shadow-lg",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-blue-800 text-center font-medium",
                                        children: "💰 Bạn sẽ approve giao dịch mua vé trong ví"
                                    }, void 0, false, {
                                        fileName: "[project]/components/LotteryGame.tsx",
                                        lineNumber: 253,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/LotteryGame.tsx",
                                    lineNumber: 252,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 219,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/LotteryGame.tsx",
                    lineNumber: 214,
                    columnNumber: 9
                }, this) : /* Show Tickets Only */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600",
                            children: "🎫 Vé Của Tôi"
                        }, void 0, false, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 262,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: myTickets.map((ticket)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between mb-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-500 font-medium mb-1",
                                                            children: "Số đã chọn:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/LotteryGame.tsx",
                                                            lineNumber: 268,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 tracking-wider",
                                                            children: ticket.number.padStart(6, '0')
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/LotteryGame.tsx",
                                                            lineNumber: 269,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/LotteryGame.tsx",
                                                    lineNumber: 267,
                                                    columnNumber: 19
                                                }, this),
                                                !ticket.checked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: async ()=>{
                                                        try {
                                                            setCheckingTicketId(ticket.id);
                                                            // Xác minh vé trước
                                                            await actions.checkAndClaim(ticket.id);
                                                            // Sau khi xác minh xong mới hiển thị kết quả
                                                            const matchingDigits = countMatchingDigits(ticket.number, ticket.winningNumber);
                                                            setMyTickets((prev)=>prev.map((t)=>t.id === ticket.id ? {
                                                                        ...t,
                                                                        checked: true,
                                                                        matchingDigits
                                                                    } : t));
                                                            setCheckingTicketId(null);
                                                        } catch (error) {
                                                            setCheckingTicketId(null);
                                                            if (error instanceof Error && error.message.includes("rejected")) {
                                                                alert("❌ Bạn đã từ chối giao dịch");
                                                            } else {
                                                                alert("❌ Lỗi: " + (error instanceof Error ? error.message : String(error)));
                                                            }
                                                        }
                                                    },
                                                    disabled: state.isLoading || checkingTicketId === ticket.id,
                                                    className: "bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-yellow-500/50 transform hover:-translate-y-0.5",
                                                    children: checkingTicketId === ticket.id ? "⏳ Đang xác minh..." : "🔍 Kiểm Tra"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/LotteryGame.tsx",
                                                    lineNumber: 274,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/LotteryGame.tsx",
                                            lineNumber: 266,
                                            columnNumber: 17
                                        }, this),
                                        ticket.checked && ticket.matchingDigits !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `mt-4 p-6 rounded-2xl shadow-xl ${ticket.matchingDigits >= 2 ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-3 border-green-400 animate-pulse' : 'bg-gradient-to-br from-red-100 to-pink-100 border-3 border-red-400'}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: `text-3xl font-black mb-3 ${ticket.matchingDigits >= 2 ? 'text-green-700' : 'text-red-700'}`,
                                                        children: ticket.matchingDigits >= 2 ? getPrizeName(ticket.matchingDigits) : '😢 CHƯA TRÚNG'
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/LotteryGame.tsx",
                                                        lineNumber: 311,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-3 shadow-lg",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-500 mb-2 font-medium",
                                                                children: "Số trúng thưởng:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/LotteryGame.tsx",
                                                                lineNumber: 315,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 tracking-wider",
                                                                children: ticket.winningNumber.toString().padStart(6, '0')
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/LotteryGame.tsx",
                                                                lineNumber: 316,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/LotteryGame.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 23
                                                    }, this),
                                                    ticket.matchingDigits >= 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-2 bg-white/50 rounded-xl p-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-base text-green-700 font-bold",
                                                                children: [
                                                                    "✅ Trùng ",
                                                                    ticket.matchingDigits,
                                                                    " số cuối"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/LotteryGame.tsx",
                                                                lineNumber: 322,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-lg text-green-700 font-black",
                                                                children: [
                                                                    "💰 Thưởng ",
                                                                    getPrizePercentage(ticket.matchingDigits),
                                                                    "% giải thưởng"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/LotteryGame.tsx",
                                                                lineNumber: 325,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/LotteryGame.tsx",
                                                        lineNumber: 321,
                                                        columnNumber: 25
                                                    }, this),
                                                    ticket.matchingDigits < 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-base text-red-700 font-medium bg-white/50 rounded-xl p-3",
                                                        children: [
                                                            "Trùng ",
                                                            ticket.matchingDigits,
                                                            " số - Chưa đủ để trúng thưởng"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/LotteryGame.tsx",
                                                        lineNumber: 331,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/LotteryGame.tsx",
                                                lineNumber: 310,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/LotteryGame.tsx",
                                            lineNumber: 309,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, ticket.id, true, {
                                    fileName: "[project]/components/LotteryGame.tsx",
                                    lineNumber: 265,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 263,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-gray-500 mt-6 text-center font-medium",
                            children: '💡 Bấm "Kiểm Tra" để xem có trúng không!'
                        }, void 0, false, {
                            fileName: "[project]/components/LotteryGame.tsx",
                            lineNumber: 341,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/LotteryGame.tsx",
                    lineNumber: 261,
                    columnNumber: 9
                }, this),
                objectId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: actions.clearObject,
                        className: "text-white/80 hover:text-white underline text-base font-medium hover:scale-110 transition-transform",
                        children: "🔄 Chơi lại"
                    }, void 0, false, {
                        fileName: "[project]/components/LotteryGame.tsx",
                        lineNumber: 350,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/LotteryGame.tsx",
                    lineNumber: 349,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/LotteryGame.tsx",
            lineNumber: 167,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/LotteryGame.tsx",
        lineNumber: 166,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_3a4ae68d._.js.map