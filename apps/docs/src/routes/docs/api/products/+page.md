---
title: Products
description: Products and the brands they are sold under.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

An item a site sells, offers, or reviews, and the brand it carries.

A `Product` carries identifiers such as a SKU or a GTIN, along with its category, material, and size. Its `brand` is a `Brand`, or an [`Organization`](/docs/api/organization/create-organization-schema) when the brand is the company itself. Its price, ratings, and reviews come from the [Offers & reviews](/docs/api/offers-reviews) factories.

## Factories

<FactoryList />
