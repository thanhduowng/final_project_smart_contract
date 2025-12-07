"use client"

import { useContract } from "@/hooks/useContract"
import { useCurrentAccount } from "@iota/dapp-kit"
import { useState } from "react"

export default function LotteryGame() {
  const currentAccount = useCurrentAccount()
  const { actions, state, objectId } = useContract()
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""])
  const [myTickets, setMyTickets] = useState<Array<{id: string, number: string, winningNumber: number, checked?: boolean, matchingDigits?: number}>>([])
  const [checkingTicketId, setCheckingTicketId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [currentWinningNumber, setCurrentWinningNumber] = useState<number | null>(null)

  const getPrizeName = (matching: number): string => {
    if (matching === 6) return "🏆 Giải Đặc Biệt"
    if (matching === 5) return "🥇 Giải Nhất"
    if (matching === 4) return "🥈 Giải Nhì"
    if (matching === 3) return "🥉 Giải Ba"
    if (matching === 2) return "🎁 Giải Khuyến Khích"
    return "Không trúng"
  }

  const getPrizePercentage = (matching: number): number => {
    if (matching === 6) return 50
    if (matching === 5) return 30
    if (matching === 4) return 15
    if (matching === 3) return 10
    if (matching === 2) return 5
    return 0
  }

  const countMatchingDigits = (playerNum: string, winningNum: number): number => {
    const playerStr = playerNum.padStart(6, '0')
    const winningStr = winningNum.toString().padStart(6, '0')
    let count = 0
    
    // Count from right to left
    for (let i = 5; i >= 0; i--) {
      if (playerStr[i] === winningStr[i]) {
        count++
      } else {
        break // Stop if not matching
      }
    }
    
    return count
  }

  const handleStartGame = () => {
    // Clear old lottery object khi bắt đầu game mới
    actions.clearObject()
    
    // Random số winning và hiển thị cho test
    //const winningNumber = Math.floor(Math.random() * 900000) + 100000
    const winningNumber = 772618
    setCurrentWinningNumber(winningNumber)
    setShowForm(true)
    setMyTickets([]) // Clear old tickets
  }

  const handleDigitChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newDigits = [...digits]
      newDigits[index] = value
      setDigits(newDigits)
      
      // Auto focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`digit-${index + 1}`)
        nextInput?.focus()
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      const prevInput = document.getElementById(`digit-${index - 1}`)
      prevInput?.focus()
    }
  }

  const handlePlay = async () => {
    const playerNumber = digits.join("")
    const number = parseInt(playerNumber)
    
    if (playerNumber.length !== 6 || isNaN(number)) {
      alert("❌ Vui lòng nhập đủ 6 chữ số")
      return
    }

    if (!currentWinningNumber) {
      alert("❌ Lỗi: Không có số winning")
      return
    }

    try {
      console.log("🎫 Tạo vé số...")
      console.log("🎰 Số winning:", currentWinningNumber)
      console.log("🎯 Object ID hiện tại:", objectId)
      
      let ticketId: string | undefined
      
      // Nếu chưa có lottery, tạo mới (lần đầu tiên)
      if (!objectId) {
        console.log("📝 Tạo lottery + ticket lần đầu...")
        const result = await actions.createLotteryAndTicket(currentWinningNumber, number)
        console.log("✅ Kết quả:", result)
        ticketId = result.ticketId
      } else {
        // Đã có lottery, chỉ tạo ticket mới
        console.log("🎫 Tạo ticket mới cho lottery đã có...")
        ticketId = await actions.createTicket(number)
        console.log("✅ Ticket ID:", ticketId)
      }
      
      if (ticketId) {
        setMyTickets(prev => [...prev, { id: ticketId!, number: playerNumber, winningNumber: currentWinningNumber }])
        setDigits(["", "", "", "", "", ""])
      } else {
        console.error("❌ Không nhận được ticket ID")
        alert("⚠️ Không lấy được ticket ID. Vui lòng kiểm tra console!")
      }
    } catch (error) {
      console.error("=== LỖI TẠO VÉ ===", error)
      if (error instanceof Error && error.message.includes("rejected")) {
        alert("❌ Bạn đã từ chối giao dịch")
      } else {
        alert("❌ Lỗi: " + (error instanceof Error ? error.message : String(error)))
      }
    }
  }

  const isConnected = !!currentAccount

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 p-6 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-white mb-6 border border-white/20">
            <div className="text-center mb-6">
              <div className="text-7xl mb-4 animate-bounce">🎰</div>
              <h1 className="text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200">
                PNK Lottery
              </h1>
              <p className="text-xl text-purple-200">
                Ích nước lợi nhà!
              </p>
            </div>
          </div>
          <div className="bg-yellow-400/90 backdrop-blur-sm border-l-4 border-yellow-600 p-6 rounded-2xl shadow-xl">
            <p className="text-yellow-900 text-lg font-semibold mb-2">
              🔐 Vui lòng kết nối ví để sử dụng Lottery Game
            </p>
            <p className="text-yellow-800 text-sm">
              Bấm nút &quot;Connect Wallet&quot; ở góc trên bên phải để bắt đầu
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-white border border-white/20">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-pulse">🎰</div>
            <h1 className="text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200">
              PNK Lottery
            </h1>
            <p className="text-lg text-purple-200">
              Chơi vui, trúng lớn - Ích nước lợi nhà!
            </p>
          </div>
        </div>

        {state.error && (
          <div className="bg-red-500/20 backdrop-blur-sm border-l-4 border-red-400 p-4 rounded-2xl shadow-xl">
            <p className="text-red-100 font-medium">❌ Lỗi: {state.error.message}</p>
          </div>
        )}

        {state.hash && (
          <div className="bg-green-500/20 backdrop-blur-sm border-l-4 border-green-400 p-4 rounded-2xl shadow-xl">
            <p className="text-green-100 font-mono text-sm break-all">
              ✅ Transaction: {state.hash}
            </p>
          </div>
        )}

      {!showForm ? (
        /* Start Game Button */
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 text-center transform hover:scale-105 transition-all duration-300">
          <div className="text-7xl mb-6 animate-bounce">🎮</div>
          <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
            Sẵn sàng chơi?
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Nhấn nút bên dưới để bắt đầu cuộc chơi!
          </p>
          <button
            onClick={handleStartGame}
            className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:via-pink-700 hover:to-red-700 text-white font-bold py-5 px-16 rounded-full transition-all text-2xl shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1"
          >
            🎰 Chơi Ngay
          </button>
        </div>
      ) : myTickets.length === 0 ? (
        /* Create Ticket Form */
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
            🎫 Nhập Số Tham Gia
          </h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-xl font-medium text-gray-700 mb-6 text-center">
                Nhập 6 chữ số may mắn
              </label>
              <div className="flex justify-center gap-3">
                {digits.map((digit, index) => (
                  <input
                    key={index}
                    id={`digit-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-16 h-20 text-center text-3xl font-bold text-purple-700 bg-gradient-to-br from-purple-50 to-pink-50 border-3 border-purple-300 rounded-2xl focus:ring-4 focus:ring-purple-400 focus:border-purple-500 shadow-lg transform hover:scale-110 transition-all duration-200"
                  />
                ))}
              </div>
            </div>
            <button
              onClick={handlePlay}
              disabled={state.isLoading || digits.join("").length < 6}
              className="w-full bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 hover:from-green-600 hover:via-emerald-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all text-xl shadow-2xl hover:shadow-green-500/50 transform hover:-translate-y-1"
            >
              {state.isLoading ? "⏳ Đang tạo vé..." : "🎫 Tạo Vé Ngay"}
            </button>
            {digits.join("").length < 6 && (
              <p className="text-sm text-amber-600 text-center font-medium animate-pulse">
                ⚠️ Vui lòng nhập đủ 6 chữ số
              </p>
            )}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-2xl p-4 shadow-lg">
              <p className="text-sm text-blue-800 text-center font-medium">
                💰 Bạn sẽ approve giao dịch mua vé trong ví
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Show Tickets Only */
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">🎫 Vé Của Tôi</h2>
          <div className="space-y-4">
            {myTickets.map((ticket) => (
              <div key={ticket.id} className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 font-medium mb-1">Số đã chọn:</p>
                    <p className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 tracking-wider">
                      {ticket.number.padStart(6, '0')}
                    </p>
                  </div>
                  {!ticket.checked && (
                    <button
                      onClick={async () => {
                        try {
                          setCheckingTicketId(ticket.id)
                          
                          // Xác minh vé trước
                          await actions.checkAndClaim(ticket.id)
                          
                          // Sau khi xác minh xong mới hiển thị kết quả
                          const matchingDigits = countMatchingDigits(ticket.number, ticket.winningNumber)
                          
                          setMyTickets(prev => prev.map(t => 
                            t.id === ticket.id 
                              ? { ...t, checked: true, matchingDigits } 
                              : t
                          ))
                          setCheckingTicketId(null)
                        } catch (error) {
                          setCheckingTicketId(null)
                          if (error instanceof Error && error.message.includes("rejected")) {
                            alert("❌ Bạn đã từ chối giao dịch")
                          } else {
                            alert("❌ Lỗi: " + (error instanceof Error ? error.message : String(error)))
                          }
                        }
                      }}
                      disabled={state.isLoading || checkingTicketId === ticket.id}
                      className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-yellow-500/50 transform hover:-translate-y-0.5"
                    >
                      {checkingTicketId === ticket.id ? "⏳ Đang xác minh..." : "🔍 Kiểm Tra"}
                    </button>
                  )}
                </div>
                
                {ticket.checked && ticket.matchingDigits !== undefined && (
                  <div className={`mt-4 p-6 rounded-2xl shadow-xl ${ticket.matchingDigits >= 2 ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-3 border-green-400 animate-pulse' : 'bg-gradient-to-br from-red-100 to-pink-100 border-3 border-red-400'}`}>
                    <div className="text-center">
                      <p className={`text-3xl font-black mb-3 ${ticket.matchingDigits >= 2 ? 'text-green-700' : 'text-red-700'}`}>
                        {ticket.matchingDigits >= 2 ? getPrizeName(ticket.matchingDigits) : '😢 CHƯA TRÚNG'}
                      </p>
                      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-3 shadow-lg">
                        <p className="text-sm text-gray-500 mb-2 font-medium">Số trúng thưởng:</p>
                        <p className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 tracking-wider">
                          {ticket.winningNumber.toString().padStart(6, '0')}
                        </p>
                      </div>
                      {ticket.matchingDigits >= 2 && (
                        <div className="space-y-2 bg-white/50 rounded-xl p-3">
                          <p className="text-base text-green-700 font-bold">
                            ✅ Trùng {ticket.matchingDigits} số cuối
                          </p>
                          <p className="text-lg text-green-700 font-black">
                            💰 Thưởng {getPrizePercentage(ticket.matchingDigits)}% giải thưởng
                          </p>
                        </div>
                      )}
                      {ticket.matchingDigits < 2 && (
                        <p className="text-base text-red-700 font-medium bg-white/50 rounded-xl p-3">
                          Trùng {ticket.matchingDigits} số - Chưa đủ để trúng thưởng
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-6 text-center font-medium">
            💡 Bấm &quot;Kiểm Tra&quot; để xem có trúng không!
          </p>
        </div>
      )}

      {/* Clear Object */}
      {objectId && (
        <div className="text-center">
          <button
            onClick={actions.clearObject}
            className="text-white/80 hover:text-white underline text-base font-medium hover:scale-110 transition-transform"
          >
            🔄 Chơi lại
          </button>
        </div>
      )}
      </div>
    </div>
  )
}
