---
title: Person
description: Person nodes, profile pages, and employment roles.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

The person behind a site and the page that presents them.

A `Person` carries identity, location, work history, and education. An `EmployeeRole` adds a title and dates to a job. A `ProfilePage` makes the person the main entity of an about page. Declare the full person once and reference it by `@id` everywhere else; the [Person entity graph](/docs/recipes/person-graph) recipe shows the whole pattern.

## Factories

<FactoryList />
