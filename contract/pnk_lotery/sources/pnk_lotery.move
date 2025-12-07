// Copyright (c) Mysten Labs, Inc.
// Modifications Copyright (c) 2024 IOTA Stiftung
// SPDX-License-Identifier: Apache-2.0

/// Lottery system where players can submit 6-digit numbers and win tokens if they match
module pnk_lotery::contract {
  use iota::coin::{Self, Coin};
  use iota::balance::{Self, Balance};
  use iota::iota::IOTA;
  use iota::event;

  /// Error codes
  const E_INVALID_NUMBER: u64 = 1;
  const E_NOT_OWNER: u64 = 2;
  const E_INSUFFICIENT_BALANCE: u64 = 3;
  const E_INVALID_LOTTERY: u64 = 4;
  const E_ALREADY_CLAIMED: u64 = 5;

  /// Lottery game object
  public struct PnkLotery has key {
    id: UID,
    owner: address,
    winning_number: u64,  // 6-digit winning number (100000 - 999999)
    prize_pool: Balance<IOTA>,
    total_plays: u64,
    total_wins: u64,
  }

  /// Lottery ticket that players own
  public struct LotteryTicket has key {
    id: UID,
    lottery_id: ID,
    player: address,
    number: u64,
    claimed: bool,
  }

  /// Event emitted when someone creates a ticket
  public struct TicketCreated has copy, drop {
    ticket_id: ID,
    player: address,
    number: u64,
  }

  /// Event emitted when someone plays
  public struct PlayEvent has copy, drop {
    player: address,
    number: u64,
    matching_digits: u64,
    prize_amount: u64,
  }

  /// Event emitted when winning number is changed
  public struct WinningNumberChanged has copy, drop {
    old_number: u64,
    new_number: u64,
  }

  /// Create and share a PnkLotery object with initial winning number
  public entry fun create(winning_number: u64, ctx: &mut TxContext) {
    assert!(winning_number >= 100000 && winning_number <= 999999, E_INVALID_NUMBER);
    
    transfer::share_object(PnkLotery {
      id: object::new(ctx),
      owner: ctx.sender(),
      winning_number,
      prize_pool: balance::zero(),
      total_plays: 0,
      total_wins: 0,
    })
  }

  /// Create lottery and ticket in one transaction (recommended)
  public entry fun create_lottery_and_ticket(
    winning_number: u64,
    player_number: u64,
    ctx: &mut TxContext
  ) {
    // Validate numbers
    assert!(winning_number >= 100000 && winning_number <= 999999, E_INVALID_NUMBER);
    assert!(player_number >= 100000 && player_number <= 999999, E_INVALID_NUMBER);
    
    // Create lottery object
    let lottery = PnkLotery {
      id: object::new(ctx),
      owner: ctx.sender(),
      winning_number,
      prize_pool: balance::zero(),
      total_plays: 1,
      total_wins: 0,
    };
    
    let lottery_id = object::id(&lottery);
    let player = ctx.sender();
    
    // Create ticket
    let ticket = LotteryTicket {
      id: object::new(ctx),
      lottery_id,
      player,
      number: player_number,
      claimed: false,
    };
    
    let ticket_id = object::id(&ticket);
    
    // Share lottery object
    transfer::share_object(lottery);
    
    // Transfer ticket to player
    transfer::transfer(ticket, player);
    
    // Emit event
    event::emit(TicketCreated {
      ticket_id,
      player,
      number: player_number,
    });
  }

  /// Create a lottery ticket by submitting a 6-digit number
  public entry fun create_ticket(
    lottery: &mut PnkLotery, 
    player_number: u64, 
    ctx: &mut TxContext
  ) {
    // Validate the number is 6 digits
    assert!(player_number >= 100000 && player_number <= 999999, E_INVALID_NUMBER);
    
    let player = ctx.sender();
    lottery.total_plays = lottery.total_plays + 1;
    
    let ticket = LotteryTicket {
      id: object::new(ctx),
      lottery_id: object::id(lottery),
      player,
      number: player_number,
      claimed: false,
    };
    
    let ticket_id = object::id(&ticket);
    
    // Transfer ticket to player
    transfer::transfer(ticket, player);
    
    // Emit event
    event::emit(TicketCreated {
      ticket_id,
      player,
      number: player_number,
    });
  }

  /// Check ticket and claim prize if won
  public entry fun check_and_claim(
    lottery: &mut PnkLotery,
    ticket: &mut LotteryTicket,
    ctx: &mut TxContext
  ) {
    // Verify ticket belongs to this lottery
    assert!(ticket.lottery_id == object::id(lottery), E_INVALID_LOTTERY);
    
    // Verify ticket hasn't been claimed
    assert!(!ticket.claimed, E_ALREADY_CLAIMED);
    
    let player = ctx.sender();
    assert!(ticket.player == player, E_NOT_OWNER);
    
    // Count matching digits from right to left
    let matching_digits = count_matching_digits(ticket.number, lottery.winning_number);
    let mut prize_amount = 0u64;
    
    // Award prize based on matching digits
    if (matching_digits >= 2) {
      lottery.total_wins = lottery.total_wins + 1;
      ticket.claimed = true;
      
      let pool_balance = balance::value(&lottery.prize_pool);
      if (pool_balance > 0) {
        // Prize tiers based on matching digits:
        // 6 digits: Special Prize - 50% of pool
        // 5 digits: First Prize - 30% of pool
        // 4 digits: Second Prize - 15% of pool
        // 3 digits: Third Prize - 10% of pool
        // 2 digits: Consolation Prize - 5% of pool
        let prize_percentage = if (matching_digits == 6) {
          50
        } else if (matching_digits == 5) {
          30
        } else if (matching_digits == 4) {
          15
        } else if (matching_digits == 3) {
          10
        } else {
          5 // 2 digits
        };
        
        prize_amount = pool_balance * prize_percentage / 100;
        if (prize_amount > 0) {
          let prize_balance = balance::split(&mut lottery.prize_pool, prize_amount);
          let prize_coin = coin::from_balance(prize_balance, ctx);
          transfer::public_transfer(prize_coin, player);
        };
      };
    };
    
    // Emit event
    event::emit(PlayEvent {
      player,
      number: ticket.number,
      matching_digits,
      prize_amount,
    });
  }

  /// Count how many digits match from right to left
  fun count_matching_digits(player_num: u64, winning_num: u64): u64 {
    let mut count = 0u64;
    let mut p = player_num;
    let mut w = winning_num;
    let mut position = 0u64;
    
    while (position < 6) {
      let p_digit = p % 10;
      let w_digit = w % 10;
      
      if (p_digit == w_digit) {
        count = count + 1;
      } else {
        // Stop counting if digits don't match (must match from right)
        break
      };
      
      p = p / 10;
      w = w / 10;
      position = position + 1;
    };
    
    count
  }

  /// Add funds to the prize pool (anyone can contribute)
  public fun add_to_prize_pool(lottery: &mut PnkLotery, payment: Coin<IOTA>) {
    let coin_balance = coin::into_balance(payment);
    balance::join(&mut lottery.prize_pool, coin_balance);
  }

  /// Set winning number (only runnable by the lottery owner)
  public entry fun set_winning_number(
    lottery: &mut PnkLotery, 
    new_number: u64, 
    ctx: &TxContext
  ) {
    assert!(lottery.owner == ctx.sender(), E_NOT_OWNER);
    assert!(new_number >= 100000 && new_number <= 999999, E_INVALID_NUMBER);
    
    let old_number = lottery.winning_number;
    lottery.winning_number = new_number;
    
    event::emit(WinningNumberChanged {
      old_number,
      new_number,
    });
  }

  /// Get lottery info (view function)
  public fun get_info(lottery: &PnkLotery): (u64, u64, u64, u64) {
    (
      lottery.winning_number,
      balance::value(&lottery.prize_pool),
      lottery.total_plays,
      lottery.total_wins
    )
  }

  /// Withdraw from prize pool (only owner)
  public entry fun withdraw_prize_pool(
    lottery: &mut PnkLotery,
    amount: u64,
    ctx: &mut TxContext
  ) {
    assert!(lottery.owner == ctx.sender(), E_NOT_OWNER);
    assert!(balance::value(&lottery.prize_pool) >= amount, E_INSUFFICIENT_BALANCE);
    
    let withdrawn = balance::split(&mut lottery.prize_pool, amount);
    let coin = coin::from_balance(withdrawn, ctx);
    transfer::public_transfer(coin, ctx.sender());
  }
}

