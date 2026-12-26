---
title: "Day 2: Fulminating Farmland"
date: 2026-12-26
category: writeup
summary: "Day 2 - Fulminating Farmland"
tags: [aoc, aoc-2026]
project: advent-of-code-2026
order: 2
draft: false
protected: true
---

## The puzzle

A: Calculate distance robot travels.
B: Maximize distance robot travels.

## Approach

Step through with `findNext` which finds distance travelled given pointer and letter. Reuse for part b, but store max in a map.

## Code

```go
package solutions

import (
	"fmt"
	"strings"
)

const WAYPOINTS = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv"
const WAYPOINTS_LEN = 48

func Day02PartA(input string, verbose bool) (int, error) {
	ptr := 1
	totalDist := 0

	for _, p := range input {
		diff, err := findNext(ptr, p)
		if err != nil {
			return 0, err
		}

		totalDist += diff
		ptr = (ptr + diff) % WAYPOINTS_LEN

		if verbose {
			fmt.Printf("dist: +%d, ptr: %d, p: %c\n", diff, ptr, p)
		}
	}

	return totalDist, nil
}

func findNext(start int, waypoint rune) (int, error) {
	if start < 0 || start > len(WAYPOINTS) {
		return 0, fmt.Errorf("start %d out of range [0, %d]", start, len(WAYPOINTS))
	}

	i := strings.IndexRune(WAYPOINTS[start:]+WAYPOINTS, waypoint)
	if i == -1 {
		return 0, fmt.Errorf("waypoint %q not found from index %d", waypoint, start)
	}

	return i + 1, nil
}

func Day02PartB(input string, verbose bool) (int, error) {
	countMap := make(map[rune]int)

	for _, p := range input {
		if countMap[p] == 0 {
			countMap[p] = 1
		} else {
			countMap[p] += 1
		}
	}

	ptr := 1
	totalDist := 0
	newOrder := ""

	complete := false
	for !complete {
		maxDiff := 0
		var maxKey rune
		for k, _ := range countMap {
			newMax, err := findNext(ptr, k)

			if err != nil {
				return 0, err
			}

			if newMax > maxDiff {
				maxDiff = newMax
				maxKey = k
			}
		}

		if maxDiff == 0 {
			return 0, fmt.Errorf("Failed to find max")
		}

		totalDist += maxDiff
		ptr = (ptr + maxDiff) % WAYPOINTS_LEN

		countMap[maxKey] -= 1
		if countMap[maxKey] == 0 {
			delete(countMap, maxKey)
		}

		newOrder += string(maxKey)

		if verbose {
			fmt.Printf("%s\n", newOrder)
		}

		empty := true
		for range countMap {
			// atleast one key left
			empty = false
			break
		}

		if empty {
			complete = true
		}
	}

	return totalDist, nil
}
```

## What I learned

First aoc challenge to use different sample inputs i believe. `delete()` isn't a function i use often. Cool use of maps.
