# Day 01 | Problem-Solving Journal

## Part 1: Frequency counting

**Status:** Accepted by Advent of Code (one gold star).

*Retrospective compiled from my original code comments and my reflections after solving. AI helped edit this journal, not the submitted solution.*

### 1. Understand

The task is to identify the three most frequently occurring numerical IDs and multiply those IDs together. Frequency determines which IDs to select; the IDs themselves determine the final product.

- Input: a text file containing numerical IDs.
- Output: the product of the three selected IDs.

### 2. Plan

My approach was to count occurrences first, rank the IDs by their frequency, and then multiply the selected IDs.

### 3. Divide

I broke the implementation into five smaller operations:

1. Read the text file using Node.js and convert its contents into an array of numbers.
2. Build a frequency table using a JavaScript object.
3. Convert the object into an array of key-value pairs with `Object.entries()`.
4. Sort the entries by their frequency in descending order.
5. Multiply the IDs from the first three entries.

### 4. Implement and reassess

I started with the example data to check that the frequency table made sense before using the full input. I used intermediate `console.log()` statements to inspect the data at different stages.

One of the more interesting parts was figuring out how to work with the frequency object. I researched the relevant JavaScript methods using Google and documentation, rather than using Google's AI mode, and used `Object.entries()` to obtain sortable pairs.

The sorting step also required me to distinguish between the ID and its frequency. I wanted to rank by the count, but multiply the IDs, not the counts.

### 5. AI assistance

I wrote and submitted the solution independently. I used conventional search and documentation to investigate JavaScript syntax and methods. AI was used afterwards to help organize this retrospective.

### 6. Reflection

Syntax was a significant bottleneck. In my usual AI-assisted software development workflow, much of my attention goes toward low-level design, system architecture, and reviewing generated implementation details.

Recognizing a correct JavaScript expression is not the same as being able to produce it independently. This challenge exposed the difference.

I want to exercise that syntactic fluency alongside computational thinking throughout Advent of Code, without losing sight of the larger engineering skills.

The problem also reinforced the value of decomposition: each step became easier to reason about when I treated it as a separate operation and inspected its output before moving on.

[Original solution](part-1.js)

## Part 2

Pending.
