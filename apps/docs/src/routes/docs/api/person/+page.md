---
title: Person
description: Person nodes, profile pages, employment roles, and interaction counts.
---

<script>
  import FactoryList from "#lib/components/FactoryList.svelte";
</script>

The person behind a site and the page that presents them.

A `Person` carries identity, location, work history, and education. An `EmployeeRole` adds a title and dates to a job. An `InteractionCounter` records a count such as followers. A `ProfilePage` makes a person, or an organization, the main entity of an about page. Declare the full person once and reference it by `@id` everywhere else; the [Person entity graph](/docs/recipes/person-graph) recipe shows the whole pattern.

## Factories

<FactoryList />
