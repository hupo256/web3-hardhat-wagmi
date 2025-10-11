// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract ETHCounter {
  uint256 private _count;
  mapping(address => uint256) public ethBalances; // 记录每个地址的ETH余额

  event Increment(address indexed caller, uint256 newValue);
  event Decrement(address indexed caller, uint256 newValue);
  event Reset(address indexed caller);
  event ETHReceived(address indexed from, uint256 amount);
  event ETHWithdrawn(address indexed to, uint256 amount);

  receive() external payable {
    ethBalances[msg.sender] += msg.value;
    emit ETHReceived(msg.sender, msg.value);
  }

  // 获取合约实际的 ETH 余额
  function getContractBalance() external view returns (uint256) {
    return address(this).balance;
  }

  // 提现功能
  function withdrawETH(uint256 amount) external {
    require(ethBalances[msg.sender] >= amount, "Insufficient balance");
    ethBalances[msg.sender] -= amount;
    payable(msg.sender).transfer(amount);
    emit ETHWithdrawn(msg.sender, amount);
  }

  // 手动设置账户余额（仅用于测试目的）
  function setETHBalance(address account, uint256 amount) external {
    ethBalances[account] = amount;
  }

  // 原有计数器功能
  function current() external view returns (uint256) {
    return _count;
  }

  function increment() external {
    unchecked {
      _count += 1;
    }
    emit Increment(msg.sender, _count);
  }

  function decrement() external {
    require(_count > 0, "Counter: below zero");
    unchecked {
      _count -= 1;
    }
    emit Decrement(msg.sender, _count);
  }

  function reset() external {
    _count = 0;
    emit Reset(msg.sender);
  }
}
