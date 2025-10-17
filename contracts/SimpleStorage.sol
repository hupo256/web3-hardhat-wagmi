// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract SimpleStorage {
  // 初始值为 24
  uint256 public number = 333;

  event ValueChanged(address indexed setter, uint256 newValue);

  function store(uint256 num) public {
    number = num;
    emit ValueChanged(msg.sender, num);
  }

  function retrieve() public view returns (uint256) {
    return number;
  }
}
