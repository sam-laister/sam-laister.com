---
title: "Day 1: Dusty Shed"
date: 2026-12-23
category: writeup
summary: "Day 1 - Dusty Shed"
tags: [aoc, aoc-2026]
project: advent-of-code-2026
order: 1
draft: false
protected: true
---

## The puzzle

A: Find 3 most common items in list
B: Find 3 least common items in list 

## Approach

Sort into map. Loop through to find most common key, remove key from map, repeat 3 times. For least common, change logic for matching key.

## Code

Fenced blocks with a language tag are syntax-highlighted at build time:

```go
package solutions

import (
	"fmt"
	"strconv"
	"strings"
)

func Day01PartA(input string, verbose bool) (int, error) {
	ids := strings.Split(input, "\n")
	m := make(map[string]int)

	// sort into map
	for _, id := range ids {
		trimId := strings.TrimSpace(id)
		if m[trimId] == 0 {
			m[trimId] = 1
		} else {
			m[trimId] = m[trimId] + 1
		}
	}

	// get top 3
	total := 1

	for range 3 {
		currentMax := -1
		maxKey := ""

		for key, amount := range m {

			if amount >= currentMax {
				currentMax = amount
				maxKey = key
			}
		}

		if currentMax == -1 || maxKey == "" {
			return 0, fmt.Errorf("Something went wrong finding top 3 values")
		}

		keyInt, err := strconv.Atoi(maxKey)
		if err != nil {
			return 0, err
		}

		total = total * keyInt
		delete(m, maxKey)
	}

	return total, nil
}

func Day01PartB(input string, verbose bool) (int, error) {
	ids := strings.Split(input, "\n")
	m := make(map[string]int)

	// sort into map
	for _, id := range ids {
		trimId := strings.TrimSpace(id)
		if m[trimId] == 0 {
			m[trimId] = 1
		} else {
			m[trimId] = m[trimId] + 1
		}
	}

	// get top 3
	total := 1

	for range 3 {
		currentMin := 100000000
		minKey := ""

		for key, amount := range m {
			if currentMin >= amount {
				currentMin = amount
				minKey = key
			}
		}

		if currentMin == -1 || minKey == "" {
			return 0, fmt.Errorf("Something went wrong finding bottom 3 values")
		}

		keyInt, err := strconv.Atoi(minKey)
		if err != nil {
			return 0, err
		}

		total = total * keyInt
		delete(m, minKey)
	}

	return total, nil
}
```

## What I learned

Basic intro. Served as refresher on Golang.
