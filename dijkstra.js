// Dijkstra's Algorithm — Shortest Path in a Weighted Graph

// ==========================================
// MIN-HEAP PRIORITY QUEUE
// ==========================================

class MinHeap {
	constructor() {
		this.heap = []
	}

	insert(vertex, distance) {
		this.heap.push({ vertex, distance })
		this._bubbleUp(this.heap.length - 1)
	}

	extractMin() {
		if (this.heap.length === 0) return null
		const min = this.heap[0]
		const last = this.heap.pop()
		if (this.heap.length > 0) {
			this.heap[0] = last
			this._sinkDown(0)
		}
		return min
	}

	isEmpty() {
		return this.heap.length === 0
	}

	_bubbleUp(i) {
		while (i > 0) {
			const parent = Math.floor((i - 1) / 2)
			if (this.heap[parent].distance <= this.heap[i].distance) break
			;[this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]]
			i = parent
		}
	}

	_sinkDown(i) {
		while (true) {
			let smallest = i
			const left = 2 * i + 1
			const right = 2 * i + 2
			if (left < this.heap.length && this.heap[left].distance < this.heap[smallest].distance) smallest = left
			if (right < this.heap.length && this.heap[right].distance < this.heap[smallest].distance) smallest = right
			if (smallest === i) break
			;[this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]]
			i = smallest
		}
	}
}

// ==========================================
// DIJKSTRA'S ALGORITHM
// ==========================================

function dijkstra(graph, start) {
	const distances = {}
	const visited = new Set()
	const heap = new MinHeap()

	// Initialize all distances to Infinity
	for (const vertex in graph) {
		distances[vertex] = Infinity
	}
	distances[start] = 0

	heap.insert(start, 0)

	while (!heap.isEmpty()) {
		const { vertex, distance } = heap.extractMin()

		// Skip if already visited (we may have stale entries in the heap)
		if (visited.has(vertex)) continue
		visited.add(vertex)

		// Explore neighbors
		for (const neighbor in graph[vertex]) {
			if (visited.has(neighbor)) continue

			const newDist = distance + graph[vertex][neighbor]

			if (newDist < distances[neighbor]) {
				distances[neighbor] = newDist
				heap.insert(neighbor, newDist)
			}
		}
	}

	return distances
}

// ==========================================
// TESTING
// ==========================================

// Test 1: Provided example
console.log('========================================')
console.log('TEST 1: Provided Graph')
console.log('========================================')

const graph1 = {
	A: { B: 4, C: 2 },
	B: { A: 4, C: 5, D: 10 },
	C: { A: 2, B: 5, D: 3 },
	D: { B: 10, C: 3 },
}

const result1 = dijkstra(graph1, 'A')
console.log('\n  Shortest distances from A:')
for (const vertex in result1) {
	console.log(`    A -> ${vertex} = ${result1[vertex]}`)
}
console.log('\n  Expected: { A: 0, B: 4, C: 2, D: 5 }')
console.log(`  Match: ${result1.A === 0 && result1.B === 4 && result1.C === 2 && result1.D === 5 ? 'YES' : 'NO'}`)

// Test 2: Larger graph
console.log('\n========================================')
console.log('TEST 2: Larger Graph')
console.log('========================================')

const graph2 = {
	A: { B: 1, C: 4 },
	B: { A: 1, C: 2, D: 6 },
	C: { A: 4, B: 2, D: 3, E: 8 },
	D: { B: 6, C: 3, E: 1, F: 5 },
	E: { C: 8, D: 1, F: 2 },
	F: { D: 5, E: 2 },
}

const result2 = dijkstra(graph2, 'A')
console.log('\n  Shortest distances from A:')
for (const vertex in result2) {
	console.log(`    A -> ${vertex} = ${result2[vertex]}`)
}

// Test 3: Different starting vertex
console.log('\n========================================')
console.log('TEST 3: Start from D')
console.log('========================================')

const result3 = dijkstra(graph1, 'D')
console.log('\n  Shortest distances from D:')
for (const vertex in result3) {
	console.log(`    D -> ${vertex} = ${result3[vertex]}`)
}

// Test 4: Single vertex graph
console.log('\n========================================')
console.log('TEST 4: Single Vertex')
console.log('========================================')

const graph3 = { X: {} }
const result4 = dijkstra(graph3, 'X')
console.log('\n  Shortest distances from X:')
for (const vertex in result4) {
	console.log(`    X -> ${vertex} = ${result4[vertex]}`)
}
