import assert from 'node:assert/strict'
import test from 'node:test'

import { parseProductsResponse } from '../src/lib/product'

test('parses backend product pagination metadata', () => {
  const products = [{ id: 1, name: 'Produk pertama' }]
  const result = parseProductsResponse(
    {
      data: products,
      pagination: {
        total: 507,
        page: 1,
        limit: 20,
        totalPages: 26,
      },
    },
    1,
    20,
  )

  assert.deepEqual(result.products, products)
  assert.deepEqual(result.pagination, {
    total: 507,
    page: 1,
    limit: 20,
    totalPages: 26,
  })
})

test('parses data and pagination in a wrapped API response', () => {
  const products = [{ id: 21, name: 'Produk berikutnya' }]
  const result = parseProductsResponse(
    {
      data: {
        data: products,
        pagination: {
          total: 507,
          page: 2,
          limit: 20,
          totalPages: 26,
        },
      },
    },
    2,
    20,
  )

  assert.deepEqual(result.products, products)
  assert.equal(result.pagination.page, 2)
})
