// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Counter {
  uint256 private value = 121;

  function getValue() public view returns (uint256) {
    return value;
  }

  function setValue(uint256 _value) public {
    value = _value;
  }

  function increment() public {
    value += 1;
  }

  function decrement() public {
    // 防止下溢（Solidity 0.8+ 默认开启溢出检查）
    require(value > 0, "Value cannot go below zero");
    value -= 1;
  }
}
