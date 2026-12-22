import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  createAggregateOfferSchema,
  createAggregateRatingSchema,
  createArticleSchema,
  createBlogSchema,
  createBrandSchema,
  createBreadcrumbListSchema,
  createCollectionPageRefSchema,
  createCollectionPageSchema,
  createCollegeOrUniversitySchema,
  createContactPointSchema,
  createCountrySchema,
  createDefinedTermSchema,
  createEducationalCredentialSchema,
  createEducationalOrganizationSchema,
  createEmployeeRoleSchema,
  createEventSchema,
  createGeoCoordinatesSchema,
  createHighSchoolSchema,
  createImageObjectSchema,
  createInteractionCounterSchema,
  createItemListSchema,
  createLocalBusinessSchema,
  createNodeRef,
  createOfferSchema,
  createOpeningHoursSpecificationSchema,
  createOrganizationSchema,
  createPersonSchema,
  createPlaceSchema,
  createPostalAddressSchema,
  createProductSchema,
  createProfilePageSchema,
  createRatingSchema,
  createReviewSchema,
  createSoftwareApplicationSchema,
  createSoftwareSourceCodeSchema,
  createUrlItemListSchema,
  createVirtualLocationSchema,
  createWebPageSchema,
  createWebSiteSchema,
} from "structured-data-generators";

describe("options-bag factories stamp their literal @type", () => {
  const person = createPersonSchema({ name: "x" });
  const list = createItemListSchema(["https://example.com/a"]);
  const cases: [{ "@type": string }, string][] = [
    [createOrganizationSchema({ name: "x" }), "Organization"],
    [createEmployeeRoleSchema({}), "EmployeeRole"],
    [createEducationalOrganizationSchema({ name: "x" }), "EducationalOrganization"],
    [createCollegeOrUniversitySchema({ name: "x" }), "CollegeOrUniversity"],
    [createHighSchoolSchema({ name: "x" }), "HighSchool"],
    [createEducationalCredentialSchema({ name: "x" }), "EducationalOccupationalCredential"],
    [createWebPageSchema({ "@id": "https://example.com/p" }), "WebPage"],
    [createSoftwareSourceCodeSchema({ name: "x" }), "SoftwareSourceCode"],
    [person, "Person"],
    [createProfilePageSchema({ mainEntity: person }), "ProfilePage"],
    [createDefinedTermSchema({ name: "x" }), "DefinedTerm"],
    [createCollectionPageSchema({ name: "x", url: "u", mainEntity: list }), "CollectionPage"],
    [createWebSiteSchema({ name: "x", url: "u" }), "WebSite"],
    [createArticleSchema({ headline: "h", datePublished: "d" }), "BlogPosting"],
  ];
  for (const [schema, expected] of cases) {
    it(`stamps ${expected}`, () => {
      assert.equal(schema["@type"], expected);
    });
  }
});

describe("positional factories", () => {
  it("createPlaceSchema nests a PostalAddress", () => {
    assert.deepEqual(createPlaceSchema("London", "GB"), {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
    });
  });

  it("createCountrySchema", () => {
    assert.deepEqual(createCountrySchema("United Kingdom"), {
      "@type": "Country",
      name: "United Kingdom",
    });
  });

  it("createCollectionPageRefSchema", () => {
    assert.deepEqual(createCollectionPageRefSchema("https://example.com/blog"), {
      "@type": "CollectionPage",
      url: "https://example.com/blog",
    });
  });

  it("createNodeRef", () => {
    assert.deepEqual(createNodeRef("https://example.com/#website"), {
      "@id": "https://example.com/#website",
    });
  });
});

describe("createBreadcrumbListSchema", () => {
  it("numbers positions from 1 and maps url to item", () => {
    const crumbs = createBreadcrumbListSchema([
      { name: "Home", url: "https://example.com" },
      { name: "Blog" },
    ]);
    assert.deepEqual(crumbs, {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://example.com" },
        { "@type": "ListItem", position: 2, name: "Blog" },
      ],
    });
  });

  it("omits the item key entirely for entries without a url", () => {
    const crumbs = createBreadcrumbListSchema([{ name: "Here" }]);
    assert.ok(!("item" in crumbs.itemListElement[0]));
  });
});

describe("createItemListSchema and createUrlItemListSchema", () => {
  const urls = ["https://a.test", "https://b.test"];

  it("createItemListSchema counts items, numbers positions from 1 and emits item", () => {
    assert.equal(
      JSON.stringify(createItemListSchema(urls)),
      '{"@type":"ItemList","numberOfItems":2,"itemListElement":[{"@type":"ListItem","position":1,"item":"https://a.test"},{"@type":"ListItem","position":2,"item":"https://b.test"}]}',
    );
  });

  it("createItemListSchema emits each entry as the item it is", () => {
    assert.equal(
      JSON.stringify(
        createItemListSchema([
          createNodeRef("https://example.com/blog/a#article"),
          "https://example.com/blog/b",
          createArticleSchema({
            url: "https://example.com/blog/c",
            headline: "C",
            datePublished: "2026-07-20",
          }),
        ]),
      ),
      '{"@type":"ItemList","numberOfItems":3,"itemListElement":[{"@type":"ListItem","position":1,"item":{"@id":"https://example.com/blog/a#article"}},{"@type":"ListItem","position":2,"item":"https://example.com/blog/b"},{"@type":"ListItem","position":3,"item":{"@type":"BlogPosting","url":"https://example.com/blog/c","headline":"C","datePublished":"2026-07-20"}}]}',
    );
  });

  it("createUrlItemListSchema emits url instead of item", () => {
    assert.equal(
      JSON.stringify(createUrlItemListSchema(urls)),
      '{"@type":"ItemList","numberOfItems":2,"itemListElement":[{"@type":"ListItem","position":1,"url":"https://a.test"},{"@type":"ListItem","position":2,"url":"https://b.test"}]}',
    );
  });

  it("both handle an empty list", () => {
    const expected = '{"@type":"ItemList","numberOfItems":0,"itemListElement":[]}';
    assert.equal(JSON.stringify(createItemListSchema([])), expected);
    assert.equal(JSON.stringify(createUrlItemListSchema([])), expected);
  });
});

describe("createArticleSchema @type default", () => {
  it("an explicit undefined @type falls back to BlogPosting and stays first", () => {
    const article = createArticleSchema({
      "@type": undefined,
      headline: "h",
      datePublished: "d",
    });
    assert.equal(
      JSON.stringify(article),
      '{"@type":"BlogPosting","headline":"h","datePublished":"d"}',
    );
  });

  it("defaults to BlogPosting", () => {
    assert.equal(
      createArticleSchema({ headline: "h", datePublished: "d" })["@type"],
      "BlogPosting",
    );
  });

  it("an explicit @type wins", () => {
    assert.equal(
      createArticleSchema({ "@type": "Article", headline: "h", datePublished: "d" })["@type"],
      "Article",
    );
  });
});

describe("createSoftwareApplicationSchema @type default", () => {
  it("defaults to SoftwareApplication, also for an explicit undefined, and stays first", () => {
    const expected = '{"@type":"SoftwareApplication","name":"n"}';
    assert.equal(JSON.stringify(createSoftwareApplicationSchema({ name: "n" })), expected);
    assert.equal(
      JSON.stringify(createSoftwareApplicationSchema({ name: "n", "@type": undefined })),
      expected,
    );
  });

  for (const type of ["WebApplication", "MobileApplication", "VideoGame"] as const) {
    it(`an explicit ${type} wins and lands first, even when passed last`, () => {
      assert.equal(
        JSON.stringify(createSoftwareApplicationSchema({ url: "u", name: "n", "@type": type })),
        `{"@type":"${type}","url":"u","name":"n"}`,
      );
    });
  }
});

describe("createEventSchema @type default", () => {
  it("defaults to Event, also for an explicit undefined, and stays first", () => {
    const expected = '{"@type":"Event","name":"n"}';
    assert.equal(JSON.stringify(createEventSchema({ name: "n" })), expected);
    assert.equal(JSON.stringify(createEventSchema({ name: "n", "@type": undefined })), expected);
  });

  it("an explicit @type wins and lands first, even when passed last", () => {
    assert.equal(
      JSON.stringify(createEventSchema({ url: "u", name: "n", "@type": "MusicEvent" })),
      '{"@type":"MusicEvent","url":"u","name":"n"}',
    );
  });
});

describe("createLocalBusinessSchema @type default", () => {
  it("defaults to LocalBusiness, also for an explicit undefined, and stays first", () => {
    const expected = '{"@type":"LocalBusiness","name":"n"}';
    assert.equal(JSON.stringify(createLocalBusinessSchema({ name: "n" })), expected);
    assert.equal(
      JSON.stringify(createLocalBusinessSchema({ name: "n", "@type": undefined })),
      expected,
    );
  });

  it("an explicit @type wins and lands first, even when passed last", () => {
    assert.equal(
      JSON.stringify(createLocalBusinessSchema({ url: "u", name: "n", "@type": "Dentist" })),
      '{"@type":"Dentist","url":"u","name":"n"}',
    );
  });
});

// The factories' whole contract: stamp @type first, then the options verbatim.
// Exact strings pin both the no-injection guarantee and JSON key order, which
// consumers may byte-snapshot.
describe("factories inject nothing and preserve key order", () => {
  it("createArticleSchema", () => {
    assert.equal(
      JSON.stringify(createArticleSchema({ headline: "h", datePublished: "2026-01-01" })),
      '{"@type":"BlogPosting","headline":"h","datePublished":"2026-01-01"}',
    );
  });

  it("createArticleSchema with an explicit @type", () => {
    assert.equal(
      JSON.stringify(
        createArticleSchema({ "@type": "Article", headline: "h", datePublished: "d" }),
      ),
      '{"@type":"Article","headline":"h","datePublished":"d"}',
    );
  });

  it("createWebSiteSchema", () => {
    assert.equal(
      JSON.stringify(createWebSiteSchema({ name: "n", url: "https://example.com" })),
      '{"@type":"WebSite","name":"n","url":"https://example.com"}',
    );
  });

  it("createCollectionPageSchema", () => {
    const list = createItemListSchema(["https://example.com/a"]);
    assert.equal(
      JSON.stringify(
        createCollectionPageSchema({ name: "n", url: "https://example.com", mainEntity: list }),
      ),
      '{"@type":"CollectionPage","name":"n","url":"https://example.com","mainEntity":{"@type":"ItemList","numberOfItems":1,"itemListElement":[{"@type":"ListItem","position":1,"item":"https://example.com/a"}]}}',
    );
  });

  it("createSoftwareSourceCodeSchema with @id, url and sameAs", () => {
    assert.equal(
      JSON.stringify(
        createSoftwareSourceCodeSchema({
          "@id": "https://example.com/#software",
          name: "n",
          url: "https://example.com",
          codeRepository: "https://github.com/o/r",
          sameAs: ["https://www.npmjs.com/package/n"],
        }),
      ),
      '{"@type":"SoftwareSourceCode","@id":"https://example.com/#software","name":"n","url":"https://example.com","codeRepository":"https://github.com/o/r","sameAs":["https://www.npmjs.com/package/n"]}',
    );
  });

  it("options keep their literal order: inLanguage first lands right after @type", () => {
    assert.equal(
      JSON.stringify(createArticleSchema({ inLanguage: "en", headline: "h", datePublished: "d" })),
      '{"@type":"BlogPosting","inLanguage":"en","headline":"h","datePublished":"d"}',
    );
  });
});

// Inputs that only use fields from before the core-entity additions. The expected strings were
// captured from the package as it was before those additions, so they prove that every existing
// input still emits the same bytes. createItemListSchema is pinned in its own describe block above,
// and the place, country, defined term and reference factories inside the nodes that nest them.
describe("existing inputs emit unchanged bytes", () => {
  const cases: [string, () => unknown, string][] = [
    [
      "createOrganizationSchema",
      () =>
        createOrganizationSchema({
          name: "Example Corp",
          url: "https://example.com",
          description: "Makes examples",
          location: createPlaceSchema("London", "GB"),
          sameAs: ["https://www.wikidata.org/wiki/Q1"],
        }),
      '{"@type":"Organization","name":"Example Corp","url":"https://example.com","description":"Makes examples","location":{"@type":"Place","address":{"@type":"PostalAddress","addressLocality":"London","addressCountry":"GB"}},"sameAs":["https://www.wikidata.org/wiki/Q1"]}',
    ],
    [
      "createOrganizationSchema with a text location",
      () => createOrganizationSchema({ location: "Remote", name: "Example Corp" }),
      '{"@type":"Organization","location":"Remote","name":"Example Corp"}',
    ],
    [
      "createEmployeeRoleSchema",
      () =>
        createEmployeeRoleSchema({
          roleName: "Engineer",
          startDate: "2024-03",
          endDate: "2025-01",
          worksFor: createOrganizationSchema({ name: "Example Corp" }),
        }),
      '{"@type":"EmployeeRole","roleName":"Engineer","startDate":"2024-03","endDate":"2025-01","worksFor":{"@type":"Organization","name":"Example Corp"}}',
    ],
    [
      "createEducationalOrganizationSchema",
      () =>
        createEducationalOrganizationSchema({
          name: "Academy",
          url: "https://academy.example.com",
          sameAs: ["https://www.wikidata.org/wiki/Q2"],
          location: "Online",
        }),
      '{"@type":"EducationalOrganization","name":"Academy","url":"https://academy.example.com","sameAs":["https://www.wikidata.org/wiki/Q2"],"location":"Online"}',
    ],
    [
      "createCollegeOrUniversitySchema",
      () =>
        createCollegeOrUniversitySchema({
          name: "University",
          url: "https://uni.example.com",
          location: createPlaceSchema("Cambridge", "GB"),
          sameAs: ["https://www.wikidata.org/wiki/Q3"],
        }),
      '{"@type":"CollegeOrUniversity","name":"University","url":"https://uni.example.com","location":{"@type":"Place","address":{"@type":"PostalAddress","addressLocality":"Cambridge","addressCountry":"GB"}},"sameAs":["https://www.wikidata.org/wiki/Q3"]}',
    ],
    [
      "createHighSchoolSchema",
      () =>
        createHighSchoolSchema({ name: "School", location: createPlaceSchema("Cambridge", "GB") }),
      '{"@type":"HighSchool","name":"School","location":{"@type":"Place","address":{"@type":"PostalAddress","addressLocality":"Cambridge","addressCountry":"GB"}}}',
    ],
    [
      "createEducationalCredentialSchema",
      () =>
        createEducationalCredentialSchema({
          name: "BA Mathematics",
          credentialCategory: createDefinedTermSchema({ name: "Degree", termCode: "BA" }),
          educationalLevel: "Bachelor",
          datePublished: "2024-06",
          recognizedBy: createCollegeOrUniversitySchema({ name: "University" }),
        }),
      '{"@type":"EducationalOccupationalCredential","name":"BA Mathematics","credentialCategory":{"@type":"DefinedTerm","name":"Degree","termCode":"BA"},"educationalLevel":"Bachelor","datePublished":"2024-06","recognizedBy":{"@type":"CollegeOrUniversity","name":"University"}}',
    ],
    [
      "createWebPageSchema",
      () =>
        createWebPageSchema({
          "@id": "https://example.com/contact",
          url: "https://example.com/contact",
          isPartOf: createNodeRef("https://example.com/#website"),
        }),
      '{"@type":"WebPage","@id":"https://example.com/contact","url":"https://example.com/contact","isPartOf":{"@id":"https://example.com/#website"}}',
    ],
    [
      "createSoftwareSourceCodeSchema",
      () =>
        createSoftwareSourceCodeSchema({
          "@id": "https://example.com/#software",
          name: "lib",
          url: "https://example.com",
          description: "A library",
          codeRepository: "https://github.com/o/r",
          programmingLanguage: ["TypeScript", "Svelte"],
          author: createPersonSchema({ name: "Ada" }),
          license: "https://github.com/o/r/blob/main/LICENSE",
          dateCreated: "2024-01-01",
          dateModified: "2025-01-01",
          sameAs: ["https://www.npmjs.com/package/lib"],
        }),
      '{"@type":"SoftwareSourceCode","@id":"https://example.com/#software","name":"lib","url":"https://example.com","description":"A library","codeRepository":"https://github.com/o/r","programmingLanguage":["TypeScript","Svelte"],"author":{"@type":"Person","name":"Ada"},"license":"https://github.com/o/r/blob/main/LICENSE","dateCreated":"2024-01-01","dateModified":"2025-01-01","sameAs":["https://www.npmjs.com/package/lib"]}',
    ],
    [
      "createPersonSchema",
      () =>
        createPersonSchema({
          "@id": "https://example.com/#person",
          mainEntityOfPage: createNodeRef("https://example.com/about"),
          name: "Ada Lovelace",
          givenName: "Ada",
          familyName: "Lovelace",
          url: "https://example.com",
          image: ["https://example.com/a.jpg", "https://example.com/b.jpg"],
          homeLocation: createPlaceSchema("London", "GB"),
          birthPlace: createCountrySchema("England"),
          jobTitle: "Mathematician",
          description: "Wrote the first algorithm.",
          knowsLanguage: ["en", "fr"],
          knowsAbout: "Mathematics",
          worksFor: [
            createOrganizationSchema({ name: "Example Corp" }),
            createEmployeeRoleSchema({
              roleName: "Analyst",
              worksFor: createOrganizationSchema({ name: "Engine Co" }),
            }),
          ],
          alumniOf: createCollegeOrUniversitySchema({ name: "University" }),
          hasCredential: [createEducationalCredentialSchema({ name: "BA" })],
          sameAs: ["https://en.wikipedia.org/wiki/Ada_Lovelace"],
        }),
      '{"@type":"Person","@id":"https://example.com/#person","mainEntityOfPage":{"@id":"https://example.com/about"},"name":"Ada Lovelace","givenName":"Ada","familyName":"Lovelace","url":"https://example.com","image":["https://example.com/a.jpg","https://example.com/b.jpg"],"homeLocation":{"@type":"Place","address":{"@type":"PostalAddress","addressLocality":"London","addressCountry":"GB"}},"birthPlace":{"@type":"Country","name":"England"},"jobTitle":"Mathematician","description":"Wrote the first algorithm.","knowsLanguage":["en","fr"],"knowsAbout":"Mathematics","worksFor":[{"@type":"Organization","name":"Example Corp"},{"@type":"EmployeeRole","roleName":"Analyst","worksFor":{"@type":"Organization","name":"Engine Co"}}],"alumniOf":{"@type":"CollegeOrUniversity","name":"University"},"hasCredential":[{"@type":"EducationalOccupationalCredential","name":"BA"}],"sameAs":["https://en.wikipedia.org/wiki/Ada_Lovelace"]}',
    ],
    [
      "createPersonSchema with a single image URL",
      () => createPersonSchema({ name: "Ada", image: "https://example.com/a.jpg" }),
      '{"@type":"Person","name":"Ada","image":"https://example.com/a.jpg"}',
    ],
    [
      "createArticleSchema",
      () =>
        createArticleSchema({
          inLanguage: "en",
          headline: "Title",
          description: "Summary",
          image: ["https://example.com/1x1.jpg", "https://example.com/16x9.jpg"],
          datePublished: "2026-07-20T00:00:00.000Z",
          dateModified: "2026-07-22T00:00:00.000Z",
          author: [
            createPersonSchema({ name: "Ada" }),
            createOrganizationSchema({ name: "Example Corp" }),
          ],
          publisher: createOrganizationSchema({ name: "Example Corp" }),
          mainEntityOfPage: createWebPageSchema({ "@id": "https://example.com/blog/title" }),
          isPartOf: createNodeRef("https://example.com/#website"),
          wordCount: 1713,
          timeRequired: "PT9M",
          keywords: ["typescript", "seo"],
          articleBody: "Body",
          url: "https://example.com/blog/title",
        }),
      '{"@type":"BlogPosting","inLanguage":"en","headline":"Title","description":"Summary","image":["https://example.com/1x1.jpg","https://example.com/16x9.jpg"],"datePublished":"2026-07-20T00:00:00.000Z","dateModified":"2026-07-22T00:00:00.000Z","author":[{"@type":"Person","name":"Ada"},{"@type":"Organization","name":"Example Corp"}],"publisher":{"@type":"Organization","name":"Example Corp"},"mainEntityOfPage":{"@type":"WebPage","@id":"https://example.com/blog/title"},"isPartOf":{"@id":"https://example.com/#website"},"wordCount":1713,"timeRequired":"PT9M","keywords":["typescript","seo"],"articleBody":"Body","url":"https://example.com/blog/title"}',
    ],
    [
      "createArticleSchema as a NewsArticle",
      () =>
        createArticleSchema({
          "@type": "NewsArticle",
          headline: "Title",
          image: "https://example.com/a.jpg",
          datePublished: "d",
          mainEntityOfPage: "https://example.com/news/title",
        }),
      '{"@type":"NewsArticle","headline":"Title","image":"https://example.com/a.jpg","datePublished":"d","mainEntityOfPage":"https://example.com/news/title"}',
    ],
    [
      "createProfilePageSchema",
      () =>
        createProfilePageSchema({
          "@id": "https://example.com/about",
          url: "https://example.com/about",
          isPartOf: createNodeRef("https://example.com/#website"),
          dateCreated: "2026-03-20T00:00:00.000Z",
          dateModified: "2026-07-29T00:00:00.000Z",
          mainEntity: createPersonSchema({ "@id": "https://example.com/#person", name: "Ada" }),
        }),
      '{"@type":"ProfilePage","@id":"https://example.com/about","url":"https://example.com/about","isPartOf":{"@id":"https://example.com/#website"},"dateCreated":"2026-03-20T00:00:00.000Z","dateModified":"2026-07-29T00:00:00.000Z","mainEntity":{"@type":"Person","@id":"https://example.com/#person","name":"Ada"}}',
    ],
    [
      "createBreadcrumbListSchema",
      () =>
        createBreadcrumbListSchema([
          { name: "Home", url: "https://example.com" },
          { name: "Blog", url: "https://example.com/blog" },
          { name: "Post" },
        ]),
      '{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://example.com"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://example.com/blog"},{"@type":"ListItem","position":3,"name":"Post"}]}',
    ],
    [
      "createCollectionPageSchema",
      () =>
        createCollectionPageSchema({
          inLanguage: "en",
          name: "#typescript",
          description: "Posts tagged typescript",
          url: "https://example.com/blog/tag/typescript",
          mainEntity: createItemListSchema(["https://example.com/blog/a"]),
          isPartOf: [
            createCollectionPageRefSchema("https://example.com/blog"),
            createNodeRef("https://example.com/#website"),
          ],
          about: createDefinedTermSchema({ name: "TypeScript" }),
        }),
      '{"@type":"CollectionPage","inLanguage":"en","name":"#typescript","description":"Posts tagged typescript","url":"https://example.com/blog/tag/typescript","mainEntity":{"@type":"ItemList","numberOfItems":1,"itemListElement":[{"@type":"ListItem","position":1,"item":"https://example.com/blog/a"}]},"isPartOf":[{"@type":"CollectionPage","url":"https://example.com/blog"},{"@id":"https://example.com/#website"}],"about":{"@type":"DefinedTerm","name":"TypeScript"}}',
    ],
    [
      "createWebSiteSchema",
      () =>
        createWebSiteSchema({
          "@id": "https://example.com/#website",
          name: "Example",
          url: "https://example.com",
          description: "About",
          inLanguage: "en-GB",
          author: createPersonSchema({ "@id": "https://example.com/#person", name: "Ada" }),
          publisher: createOrganizationSchema({ name: "Example Corp" }),
        }),
      '{"@type":"WebSite","@id":"https://example.com/#website","name":"Example","url":"https://example.com","description":"About","inLanguage":"en-GB","author":{"@type":"Person","@id":"https://example.com/#person","name":"Ada"},"publisher":{"@type":"Organization","name":"Example Corp"}}',
    ],
  ];
  for (const [name, build, expected] of cases) {
    it(name, () => {
      assert.equal(JSON.stringify(build()), expected);
    });
  }
});

// The new fields follow the same contract: @type first, then the options in the caller's order.
// Each exact string pins both the output and its key order.
describe("new fields keep the caller's key order", () => {
  const image = createImageObjectSchema({
    contentUrl: "https://example.com/logo.png",
    width: 112,
    height: 112,
  });

  it("createOrganizationSchema", () => {
    assert.equal(
      JSON.stringify(
        createOrganizationSchema({
          "@id": "https://example.com/#organization",
          name: "Example Corp",
          alternateName: ["EC", "Example"],
          legalName: "Example Corporation Ltd",
          url: "https://example.com",
          logo: image,
          address: createPostalAddressSchema({
            streetAddress: "1 Example Street",
            addressLocality: "London",
            postalCode: "EC1A 1AA",
            addressCountry: "GB",
          }),
          contactPoint: [
            createContactPointSchema({ contactType: "sales", email: "s@example.com" }),
          ],
          email: "hello@example.com",
          telephone: "+44-20-7946-0000",
        }),
      ),
      '{"@type":"Organization","@id":"https://example.com/#organization","name":"Example Corp","alternateName":["EC","Example"],"legalName":"Example Corporation Ltd","url":"https://example.com","logo":{"@type":"ImageObject","contentUrl":"https://example.com/logo.png","width":112,"height":112},"address":{"@type":"PostalAddress","streetAddress":"1 Example Street","addressLocality":"London","postalCode":"EC1A 1AA","addressCountry":"GB"},"contactPoint":[{"@type":"ContactPoint","contactType":"sales","email":"s@example.com"}],"email":"hello@example.com","telephone":"+44-20-7946-0000"}',
    );
  });

  it("createImageObjectSchema", () => {
    assert.equal(
      JSON.stringify(
        createImageObjectSchema({
          "@id": "https://example.com/post#primaryimage",
          url: "https://example.com/a.jpg",
          contentUrl: "https://example.com/a.jpg",
          width: "1200 px",
          height: 675,
          caption: "Caption",
          creator: [createPersonSchema({ name: "Ada" }), createOrganizationSchema({ name: "Org" })],
          creditText: "Photo: Ada",
          copyrightNotice: "Copyright 2026 Ada",
          license: "https://creativecommons.org/licenses/by/4.0/",
          acquireLicensePage: "https://example.com/licensing",
        }),
      ),
      '{"@type":"ImageObject","@id":"https://example.com/post#primaryimage","url":"https://example.com/a.jpg","contentUrl":"https://example.com/a.jpg","width":"1200 px","height":675,"caption":"Caption","creator":[{"@type":"Person","name":"Ada"},{"@type":"Organization","name":"Org"}],"creditText":"Photo: Ada","copyrightNotice":"Copyright 2026 Ada","license":"https://creativecommons.org/licenses/by/4.0/","acquireLicensePage":"https://example.com/licensing"}',
    );
  });

  it("createImageObjectSchema with a description", () => {
    assert.equal(
      JSON.stringify(
        createImageObjectSchema({
          description: "A brass machine with columns of numbered wheels",
          contentUrl: "https://example.com/a.jpg",
          caption: "The Analytical Engine",
        }),
      ),
      '{"@type":"ImageObject","description":"A brass machine with columns of numbered wheels","contentUrl":"https://example.com/a.jpg","caption":"The Analytical Engine"}',
    );
  });

  it("createPostalAddressSchema", () => {
    assert.equal(
      JSON.stringify(
        createPostalAddressSchema({
          "@id": "https://example.com/#address",
          streetAddress: "1 Example Street",
          addressLocality: "Springfield",
          addressRegion: "IL",
          postalCode: "62701",
          addressCountry: "US",
        }),
      ),
      '{"@type":"PostalAddress","@id":"https://example.com/#address","streetAddress":"1 Example Street","addressLocality":"Springfield","addressRegion":"IL","postalCode":"62701","addressCountry":"US"}',
    );
  });

  it("createContactPointSchema", () => {
    assert.equal(
      JSON.stringify(
        createContactPointSchema({
          "@id": "https://example.com/#support",
          contactType: "customer support",
          telephone: "+1-555-555-0100",
          email: "support@example.com",
          url: "https://example.com/contact",
          areaServed: ["US", createCountrySchema("Canada")],
          availableLanguage: ["en", "fr"],
        }),
      ),
      '{"@type":"ContactPoint","@id":"https://example.com/#support","contactType":"customer support","telephone":"+1-555-555-0100","email":"support@example.com","url":"https://example.com/contact","areaServed":["US",{"@type":"Country","name":"Canada"}],"availableLanguage":["en","fr"]}',
    );
  });

  it("createInteractionCounterSchema", () => {
    assert.equal(
      JSON.stringify(
        createInteractionCounterSchema({
          userInteractionCount: 1200,
          interactionType: "https://schema.org/FollowAction",
        }),
      ),
      '{"@type":"InteractionCounter","userInteractionCount":1200,"interactionType":"https://schema.org/FollowAction"}',
    );
  });

  it("createWebSiteSchema with alternateName", () => {
    assert.equal(
      JSON.stringify(
        createWebSiteSchema({
          "@id": "https://example.com/#website",
          name: "Example",
          alternateName: ["EX", "Example.com"],
          url: "https://example.com",
        }),
      ),
      '{"@type":"WebSite","@id":"https://example.com/#website","name":"Example","alternateName":["EX","Example.com"],"url":"https://example.com"}',
    );
  });

  it("createPersonSchema with alternateName, ImageObject images, identifier and counters", () => {
    assert.equal(
      JSON.stringify(
        createPersonSchema({
          name: "Ada Lovelace",
          alternateName: "ada",
          image: [
            "https://example.com/a.jpg",
            createImageObjectSchema({ contentUrl: "https://example.com/b.jpg" }),
          ],
          identifier: "https://orcid.org/0000-0002-1825-0097",
          interactionStatistic: [
            createInteractionCounterSchema({
              interactionType: "https://schema.org/FollowAction",
              userInteractionCount: 12,
            }),
            createInteractionCounterSchema({
              interactionType: "https://schema.org/LikeAction",
              userInteractionCount: 3,
            }),
          ],
        }),
      ),
      '{"@type":"Person","name":"Ada Lovelace","alternateName":"ada","image":["https://example.com/a.jpg",{"@type":"ImageObject","contentUrl":"https://example.com/b.jpg"}],"identifier":"https://orcid.org/0000-0002-1825-0097","interactionStatistic":[{"@type":"InteractionCounter","interactionType":"https://schema.org/FollowAction","userInteractionCount":12},{"@type":"InteractionCounter","interactionType":"https://schema.org/LikeAction","userInteractionCount":3}]}',
    );
  });

  it("createArticleSchema with @id and an ImageObject image keeps @type first", () => {
    assert.equal(
      JSON.stringify(
        createArticleSchema({
          "@id": "https://example.com/news/a#article",
          "@type": "NewsArticle",
          headline: "h",
          image: image,
          datePublished: "d",
        }),
      ),
      '{"@type":"NewsArticle","@id":"https://example.com/news/a#article","headline":"h","image":{"@type":"ImageObject","contentUrl":"https://example.com/logo.png","width":112,"height":112},"datePublished":"d"}',
    );
  });

  it("createArticleSchema with mentions, about and more than one isPartOf", () => {
    assert.equal(
      JSON.stringify(
        createArticleSchema({
          mentions: [
            createPersonSchema({ name: "Charles Babbage" }),
            createNodeRef("https://example.com/#person"),
          ],
          headline: "h",
          isPartOf: [
            createBlogSchema({ "@id": "https://example.com/#blog", name: "Notes" }),
            createWebPageSchema({ "@id": "https://example.com/engines" }),
          ],
          about: createDefinedTermSchema({ name: "Analytical Engine" }),
          datePublished: "d",
        }),
      ),
      '{"@type":"BlogPosting","mentions":[{"@type":"Person","name":"Charles Babbage"},{"@id":"https://example.com/#person"}],"headline":"h","isPartOf":[{"@type":"Blog","@id":"https://example.com/#blog","name":"Notes"},{"@type":"WebPage","@id":"https://example.com/engines"}],"about":{"@type":"DefinedTerm","name":"Analytical Engine"},"datePublished":"d"}',
    );
  });

  it("createProfilePageSchema with an Organization mainEntity", () => {
    assert.equal(
      JSON.stringify(
        createProfilePageSchema({
          "@id": "https://example.com/about",
          mainEntity: createOrganizationSchema({
            "@id": "https://example.com/#organization",
            name: "Org",
          }),
        }),
      ),
      '{"@type":"ProfilePage","@id":"https://example.com/about","mainEntity":{"@type":"Organization","@id":"https://example.com/#organization","name":"Org"}}',
    );
  });

  it("createWebPageSchema with every new field", () => {
    assert.equal(
      JSON.stringify(
        createWebPageSchema({
          "@id": "https://example.com/blog/a",
          url: "https://example.com/blog/a",
          name: "A",
          description: "About A",
          inLanguage: "en",
          isPartOf: createNodeRef("https://example.com/#website"),
          breadcrumb: createNodeRef("https://example.com/blog/a#breadcrumb"),
          primaryImageOfPage: createNodeRef("https://example.com/blog/a#primaryimage"),
          datePublished: "2026-01-01",
          dateModified: "2026-01-02",
          mainEntity: createNodeRef("https://example.com/blog/a#article"),
          about: [
            createDefinedTermSchema({ name: "TypeScript" }),
            createNodeRef("https://example.com/#person"),
          ],
        }),
      ),
      '{"@type":"WebPage","@id":"https://example.com/blog/a","url":"https://example.com/blog/a","name":"A","description":"About A","inLanguage":"en","isPartOf":{"@id":"https://example.com/#website"},"breadcrumb":{"@id":"https://example.com/blog/a#breadcrumb"},"primaryImageOfPage":{"@id":"https://example.com/blog/a#primaryimage"},"datePublished":"2026-01-01","dateModified":"2026-01-02","mainEntity":{"@id":"https://example.com/blog/a#article"},"about":[{"@type":"DefinedTerm","name":"TypeScript"},{"@id":"https://example.com/#person"}]}',
    );
  });

  it("createWebPageSchema with the site it is part of", () => {
    assert.equal(
      JSON.stringify(
        createWebPageSchema({
          isPartOf: createWebSiteSchema({
            "@id": "https://example.com/#website",
            name: "Example",
            url: "https://example.com",
          }),
          "@id": "https://example.com/contact",
          name: "Contact",
        }),
      ),
      '{"@type":"WebPage","isPartOf":{"@type":"WebSite","@id":"https://example.com/#website","name":"Example","url":"https://example.com"},"@id":"https://example.com/contact","name":"Contact"}',
    );
  });

  it("createCollectionPageSchema with the blog and the listing it is part of", () => {
    assert.equal(
      JSON.stringify(
        createCollectionPageSchema({
          name: "#typescript",
          isPartOf: [
            createBlogSchema({
              "@id": "https://example.com/#blog",
              name: "Notes",
              url: "https://example.com/blog",
            }),
            createCollectionPageRefSchema("https://example.com/blog"),
          ],
          url: "https://example.com/blog/tag/typescript",
          mainEntity: createItemListSchema([]),
        }),
      ),
      '{"@type":"CollectionPage","name":"#typescript","isPartOf":[{"@type":"Blog","@id":"https://example.com/#blog","name":"Notes","url":"https://example.com/blog"},{"@type":"CollectionPage","url":"https://example.com/blog"}],"url":"https://example.com/blog/tag/typescript","mainEntity":{"@type":"ItemList","numberOfItems":0,"itemListElement":[]}}',
    );
  });

  it("options-bag factories accept @id where the caller puts it", () => {
    const id = "https://example.com/#n";
    const cases: [unknown, string][] = [
      [createEducationalOrganizationSchema({ "@id": id, name: "n" }), "EducationalOrganization"],
      [createCollegeOrUniversitySchema({ "@id": id, name: "n" }), "CollegeOrUniversity"],
      [createHighSchoolSchema({ "@id": id, name: "n" }), "HighSchool"],
      [
        createEducationalCredentialSchema({ "@id": id, name: "n" }),
        "EducationalOccupationalCredential",
      ],
      [createDefinedTermSchema({ "@id": id, name: "n" }), "DefinedTerm"],
    ];
    for (const [schema, type] of cases) {
      assert.equal(JSON.stringify(schema), `{"@type":"${type}","@id":"${id}","name":"n"}`);
    }
    assert.equal(
      JSON.stringify(createEmployeeRoleSchema({ "@id": id, roleName: "n" })),
      `{"@type":"EmployeeRole","@id":"${id}","roleName":"n"}`,
    );
    assert.equal(
      JSON.stringify(
        createCollectionPageSchema({
          name: "n",
          "@id": "https://example.com/blog",
          url: "https://example.com/blog",
          mainEntity: createItemListSchema([]),
        }),
      ),
      '{"@type":"CollectionPage","name":"n","@id":"https://example.com/blog","url":"https://example.com/blog","mainEntity":{"@type":"ItemList","numberOfItems":0,"itemListElement":[]}}',
    );
  });
});

describe("SoftwareApplication and its building blocks keep the caller's key order", () => {
  it("createOfferSchema", () => {
    assert.equal(
      JSON.stringify(
        createOfferSchema({
          "@id": "https://example.com/app#offer",
          price: 0,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: "https://example.com/pricing",
          validFrom: "2026-01-01",
          seller: createOrganizationSchema({ name: "Org" }),
          category: "Subscription",
        }),
      ),
      '{"@type":"Offer","@id":"https://example.com/app#offer","price":0,"priceCurrency":"USD","availability":"https://schema.org/InStock","url":"https://example.com/pricing","validFrom":"2026-01-01","seller":{"@type":"Organization","name":"Org"},"category":"Subscription"}',
    );
  });

  it("createRatingSchema", () => {
    assert.equal(
      JSON.stringify(
        createRatingSchema({
          "@id": "https://example.com/reviews/1#rating",
          worstRating: 1,
          bestRating: "5",
          ratingValue: "4.5",
        }),
      ),
      '{"@type":"Rating","@id":"https://example.com/reviews/1#rating","worstRating":1,"bestRating":"5","ratingValue":"4.5"}',
    );
  });

  it("createAggregateRatingSchema", () => {
    assert.equal(
      JSON.stringify(
        createAggregateRatingSchema({
          "@id": "https://example.com/app#rating",
          ratingValue: 4.6,
          bestRating: 5,
          worstRating: 1,
          ratingCount: 8864,
          reviewCount: 120,
          itemReviewed: createNodeRef("https://example.com/#app"),
        }),
      ),
      '{"@type":"AggregateRating","@id":"https://example.com/app#rating","ratingValue":4.6,"bestRating":5,"worstRating":1,"ratingCount":8864,"reviewCount":120,"itemReviewed":{"@id":"https://example.com/#app"}}',
    );
  });

  it("createReviewSchema", () => {
    assert.equal(
      JSON.stringify(
        createReviewSchema({
          "@id": "https://example.com/reviews/1#review",
          name: "Great",
          author: [createPersonSchema({ name: "Ada" }), createOrganizationSchema({ name: "Org" })],
          datePublished: "2026-03-15",
          reviewBody: "Works well",
          reviewRating: createRatingSchema({ ratingValue: 5 }),
          itemReviewed: createNodeRef("https://example.com/#app"),
        }),
      ),
      '{"@type":"Review","@id":"https://example.com/reviews/1#review","name":"Great","author":[{"@type":"Person","name":"Ada"},{"@type":"Organization","name":"Org"}],"datePublished":"2026-03-15","reviewBody":"Works well","reviewRating":{"@type":"Rating","ratingValue":5},"itemReviewed":{"@id":"https://example.com/#app"}}',
    );
  });

  it("createSoftwareApplicationSchema with every field", () => {
    assert.equal(
      JSON.stringify(
        createSoftwareApplicationSchema({
          "@id": "https://example.com/#app",
          name: "Example Notes",
          description: "Notes that sync",
          url: "https://example.com",
          image: "https://example.com/icon.png",
          screenshot: [
            "https://example.com/1.png",
            createImageObjectSchema({ contentUrl: "https://example.com/2.png" }),
          ],
          applicationCategory: "UtilitiesApplication",
          applicationSubCategory: "Notes",
          operatingSystem: ["Android", "iOS"],
          softwareRequirements: [
            "A camera",
            createSoftwareApplicationSchema({ name: "Example Runtime" }),
          ],
          featureList: ["Sync", "Search"],
          inLanguage: ["en", "sv"],
          softwareVersion: "2.1.0",
          releaseNotes: "https://example.com/changelog",
          downloadUrl: "https://example.com/app.apk",
          installUrl: "https://example.com/install",
          datePublished: "2026-01-01",
          dateModified: "2026-01-02",
          license: "https://example.com/license",
          author: createPersonSchema({ name: "Ada" }),
          publisher: createOrganizationSchema({ name: "Org" }),
          offers: [
            createOfferSchema({ price: 0 }),
            createOfferSchema({ priceCurrency: "USD", price: "4.99" }),
          ],
          aggregateRating: createAggregateRatingSchema({ ratingValue: 4.6, ratingCount: 8864 }),
          review: [createReviewSchema({ reviewBody: "Works well" })],
          sameAs: ["https://www.wikidata.org/wiki/Q1"],
        }),
      ),
      '{"@type":"SoftwareApplication","@id":"https://example.com/#app","name":"Example Notes","description":"Notes that sync","url":"https://example.com","image":"https://example.com/icon.png","screenshot":["https://example.com/1.png",{"@type":"ImageObject","contentUrl":"https://example.com/2.png"}],"applicationCategory":"UtilitiesApplication","applicationSubCategory":"Notes","operatingSystem":["Android","iOS"],"softwareRequirements":["A camera",{"@type":"SoftwareApplication","name":"Example Runtime"}],"featureList":["Sync","Search"],"inLanguage":["en","sv"],"softwareVersion":"2.1.0","releaseNotes":"https://example.com/changelog","downloadUrl":"https://example.com/app.apk","installUrl":"https://example.com/install","datePublished":"2026-01-01","dateModified":"2026-01-02","license":"https://example.com/license","author":{"@type":"Person","name":"Ada"},"publisher":{"@type":"Organization","name":"Org"},"offers":[{"@type":"Offer","price":0},{"@type":"Offer","priceCurrency":"USD","price":"4.99"}],"aggregateRating":{"@type":"AggregateRating","ratingValue":4.6,"ratingCount":8864},"review":[{"@type":"Review","reviewBody":"Works well"}],"sameAs":["https://www.wikidata.org/wiki/Q1"]}',
    );
  });
});

describe("Product, Brand and AggregateOffer keep the caller's key order", () => {
  it("createOfferSchema with itemCondition and priceValidUntil", () => {
    assert.equal(
      JSON.stringify(
        createOfferSchema({
          priceValidUntil: "2026-12-31",
          itemCondition: "https://schema.org/UsedCondition",
          price: 119.99,
        }),
      ),
      '{"@type":"Offer","priceValidUntil":"2026-12-31","itemCondition":"https://schema.org/UsedCondition","price":119.99}',
    );
  });

  it("createAggregateOfferSchema", () => {
    assert.equal(
      JSON.stringify(
        createAggregateOfferSchema({
          "@id": "https://example.com/anvil#offers",
          lowPrice: 119.99,
          highPrice: "199.99",
          priceCurrency: "USD",
          offerCount: 2,
          offers: [createOfferSchema({ price: 119.99 }), createOfferSchema({ price: 199.99 })],
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          url: "https://example.com/anvil/offers",
          validFrom: "2026-01-01",
          priceValidUntil: "2026-12-31",
          seller: createOrganizationSchema({ name: "Org" }),
          category: "Tools",
        }),
      ),
      '{"@type":"AggregateOffer","@id":"https://example.com/anvil#offers","lowPrice":119.99,"highPrice":"199.99","priceCurrency":"USD","offerCount":2,"offers":[{"@type":"Offer","price":119.99},{"@type":"Offer","price":199.99}],"availability":"https://schema.org/InStock","itemCondition":"https://schema.org/NewCondition","url":"https://example.com/anvil/offers","validFrom":"2026-01-01","priceValidUntil":"2026-12-31","seller":{"@type":"Organization","name":"Org"},"category":"Tools"}',
    );
  });

  it("createBrandSchema", () => {
    assert.equal(
      JSON.stringify(
        createBrandSchema({
          "@id": "https://example.com/#brand",
          slogan: "Built to last",
          name: "Example Tools",
          url: "https://example.com",
          logo: createImageObjectSchema({ contentUrl: "https://example.com/logo.png" }),
          description: "Tools for smiths",
          sameAs: ["https://www.wikidata.org/wiki/Q1"],
        }),
      ),
      '{"@type":"Brand","@id":"https://example.com/#brand","slogan":"Built to last","name":"Example Tools","url":"https://example.com","logo":{"@type":"ImageObject","contentUrl":"https://example.com/logo.png"},"description":"Tools for smiths","sameAs":["https://www.wikidata.org/wiki/Q1"]}',
    );
  });

  it("createProductSchema with every field", () => {
    assert.equal(
      JSON.stringify(
        createProductSchema({
          "@id": "https://example.com/anvil#product",
          name: "Example Anvil",
          description: "A steel anvil",
          url: "https://example.com/anvil",
          image: [
            "https://example.com/1.jpg",
            createImageObjectSchema({ contentUrl: "https://example.com/2.jpg" }),
          ],
          brand: createBrandSchema({ name: "Example Tools" }),
          manufacturer: createOrganizationSchema({ name: "Org" }),
          sku: "ANV-100",
          gtin: "09506000134352",
          mpn: "925872",
          productID: "isbn:123-456-789",
          model: "Classic",
          category: ["Tools", "Tools > Anvils"],
          color: ["Black", "Silver"],
          material: ["Steel", createProductSchema({ name: "Oak block" })],
          size: "XL",
          releaseDate: "2026-01-01",
          offers: [
            createOfferSchema({ price: 119.99 }),
            createAggregateOfferSchema({ highPrice: 199.99, lowPrice: 149.99 }),
          ],
          aggregateRating: createAggregateRatingSchema({ ratingValue: 4.4, reviewCount: 89 }),
          review: [createReviewSchema({ reviewBody: "Heavy" })],
          sameAs: ["https://www.wikidata.org/wiki/Q2"],
        }),
      ),
      '{"@type":"Product","@id":"https://example.com/anvil#product","name":"Example Anvil","description":"A steel anvil","url":"https://example.com/anvil","image":["https://example.com/1.jpg",{"@type":"ImageObject","contentUrl":"https://example.com/2.jpg"}],"brand":{"@type":"Brand","name":"Example Tools"},"manufacturer":{"@type":"Organization","name":"Org"},"sku":"ANV-100","gtin":"09506000134352","mpn":"925872","productID":"isbn:123-456-789","model":"Classic","category":["Tools","Tools > Anvils"],"color":["Black","Silver"],"material":["Steel",{"@type":"Product","name":"Oak block"}],"size":"XL","releaseDate":"2026-01-01","offers":[{"@type":"Offer","price":119.99},{"@type":"AggregateOffer","highPrice":199.99,"lowPrice":149.99}],"aggregateRating":{"@type":"AggregateRating","ratingValue":4.4,"reviewCount":89},"review":[{"@type":"Review","reviewBody":"Heavy"}],"sameAs":["https://www.wikidata.org/wiki/Q2"]}',
    );
  });
});

describe("Event, VirtualLocation and Place options keep the caller's key order", () => {
  it("createVirtualLocationSchema", () => {
    assert.equal(
      JSON.stringify(
        createVirtualLocationSchema({
          "@id": "https://example.com/meetup#stream",
          url: "https://example.com/live",
          name: "Livestream",
          description: "Opens ten minutes early",
        }),
      ),
      '{"@type":"VirtualLocation","@id":"https://example.com/meetup#stream","url":"https://example.com/live","name":"Livestream","description":"Opens ten minutes early"}',
    );
  });

  it("createPlaceSchema with options", () => {
    assert.equal(
      JSON.stringify(
        createPlaceSchema({
          telephone: "+44-20-7946-0000",
          "@id": "https://example.com/#hall",
          name: "Example Hall",
          address: createPostalAddressSchema({
            streetAddress: "1 Example Street",
            addressLocality: "London",
          }),
          url: "https://hall.example.com",
        }),
      ),
      '{"@type":"Place","telephone":"+44-20-7946-0000","@id":"https://example.com/#hall","name":"Example Hall","address":{"@type":"PostalAddress","streetAddress":"1 Example Street","addressLocality":"London"},"url":"https://hall.example.com"}',
    );
  });

  it("createPlaceSchema maps over options, ignoring the index map passes", () => {
    assert.equal(
      JSON.stringify([{ name: "a" }, { name: "b", address: "1 B St" }].map(createPlaceSchema)),
      '[{"@type":"Place","name":"a"},{"@type":"Place","name":"b","address":"1 B St"}]',
    );
  });

  it("createEventSchema with every field", () => {
    assert.equal(
      JSON.stringify(
        createEventSchema({
          "@id": "https://example.com/meetup#event",
          name: "Example Meetup",
          description: "Talks about examples",
          url: "https://example.com/meetup",
          image: [
            "https://example.com/1.jpg",
            createImageObjectSchema({ contentUrl: "https://example.com/2.jpg" }),
          ],
          startDate: "2026-09-18T19:00:00+01:00",
          endDate: "2026-09-18T22:00:00+01:00",
          doorTime: "2026-09-18T18:30:00+01:00",
          duration: "PT3H",
          previousStartDate: ["2026-06-18", "2026-07-18"],
          eventStatus: [
            "https://schema.org/EventRescheduled",
            "https://schema.org/EventMovedOnline",
          ],
          eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
          location: [
            createPlaceSchema("London", "GB"),
            createPostalAddressSchema({ streetAddress: "1 Example Street" }),
            createVirtualLocationSchema({ url: "https://example.com/live" }),
            "The roof terrace",
          ],
          organizer: createOrganizationSchema({ name: "Org" }),
          performer: [
            createPersonSchema({ name: "Ada" }),
            createOrganizationSchema({ name: "Band" }),
          ],
          sponsor: createPersonSchema({ name: "Charles" }),
          offers: [
            createOfferSchema({ price: 25 }),
            createAggregateOfferSchema({ highPrice: 50, lowPrice: 10 }),
          ],
          inLanguage: ["en", "sv"],
          isAccessibleForFree: false,
          maximumAttendeeCapacity: 120,
          superEvent: createEventSchema({ "@type": "Festival", name: "Example Week" }),
          subEvent: [createEventSchema({ name: "Opening talk" })],
          aggregateRating: createAggregateRatingSchema({ ratingValue: 4.8, ratingCount: 31 }),
          review: [createReviewSchema({ reviewBody: "Good talks" })],
          sameAs: ["https://www.wikidata.org/wiki/Q3"],
        }),
      ),
      '{"@type":"Event","@id":"https://example.com/meetup#event","name":"Example Meetup","description":"Talks about examples","url":"https://example.com/meetup","image":["https://example.com/1.jpg",{"@type":"ImageObject","contentUrl":"https://example.com/2.jpg"}],"startDate":"2026-09-18T19:00:00+01:00","endDate":"2026-09-18T22:00:00+01:00","doorTime":"2026-09-18T18:30:00+01:00","duration":"PT3H","previousStartDate":["2026-06-18","2026-07-18"],"eventStatus":["https://schema.org/EventRescheduled","https://schema.org/EventMovedOnline"],"eventAttendanceMode":"https://schema.org/MixedEventAttendanceMode","location":[{"@type":"Place","address":{"@type":"PostalAddress","addressLocality":"London","addressCountry":"GB"}},{"@type":"PostalAddress","streetAddress":"1 Example Street"},{"@type":"VirtualLocation","url":"https://example.com/live"},"The roof terrace"],"organizer":{"@type":"Organization","name":"Org"},"performer":[{"@type":"Person","name":"Ada"},{"@type":"Organization","name":"Band"}],"sponsor":{"@type":"Person","name":"Charles"},"offers":[{"@type":"Offer","price":25},{"@type":"AggregateOffer","highPrice":50,"lowPrice":10}],"inLanguage":["en","sv"],"isAccessibleForFree":false,"maximumAttendeeCapacity":120,"superEvent":{"@type":"Festival","name":"Example Week"},"subEvent":[{"@type":"Event","name":"Opening talk"}],"aggregateRating":{"@type":"AggregateRating","ratingValue":4.8,"ratingCount":31},"review":[{"@type":"Review","reviewBody":"Good talks"}],"sameAs":["https://www.wikidata.org/wiki/Q3"]}',
    );
  });
});

describe("Blog keeps the caller's key order", () => {
  it("createBlogSchema with every field", () => {
    assert.equal(
      JSON.stringify(
        createBlogSchema({
          url: "https://example.com/blog",
          "@id": "https://example.com/#blog",
          name: "Example Blog",
          description: "Posts about examples",
          isPartOf: createWebSiteSchema({
            "@id": "https://example.com/#website",
            name: "Example",
            url: "https://example.com",
          }),
          image: [
            "https://example.com/1.jpg",
            createImageObjectSchema({ contentUrl: "https://example.com/2.jpg" }),
          ],
          author: [createPersonSchema({ name: "Ada" }), createOrganizationSchema({ name: "Org" })],
          publisher: createOrganizationSchema({ name: "Org" }),
          blogPost: [
            createArticleSchema({
              headline: "Title",
              datePublished: "2026-07-20",
              url: "https://example.com/blog/title",
            }),
            createNodeRef("https://example.com/blog/other#article"),
          ],
          inLanguage: ["en", "sv"],
          dateModified: "2026-07-22",
          datePublished: "2026-01-01",
          about: [
            createDefinedTermSchema({ name: "TypeScript" }),
            createNodeRef("https://example.com/#person"),
          ],
          keywords: ["seo", createDefinedTermSchema({ name: "JSON-LD" })],
          mainEntityOfPage: createWebPageSchema({ "@id": "https://example.com/blog" }),
          sameAs: ["https://www.wikidata.org/wiki/Q4"],
        }),
      ),
      '{"@type":"Blog","url":"https://example.com/blog","@id":"https://example.com/#blog","name":"Example Blog","description":"Posts about examples","isPartOf":{"@type":"WebSite","@id":"https://example.com/#website","name":"Example","url":"https://example.com"},"image":["https://example.com/1.jpg",{"@type":"ImageObject","contentUrl":"https://example.com/2.jpg"}],"author":[{"@type":"Person","name":"Ada"},{"@type":"Organization","name":"Org"}],"publisher":{"@type":"Organization","name":"Org"},"blogPost":[{"@type":"BlogPosting","headline":"Title","datePublished":"2026-07-20","url":"https://example.com/blog/title"},{"@id":"https://example.com/blog/other#article"}],"inLanguage":["en","sv"],"dateModified":"2026-07-22","datePublished":"2026-01-01","about":[{"@type":"DefinedTerm","name":"TypeScript"},{"@id":"https://example.com/#person"}],"keywords":["seo",{"@type":"DefinedTerm","name":"JSON-LD"}],"mainEntityOfPage":{"@type":"WebPage","@id":"https://example.com/blog"},"sameAs":["https://www.wikidata.org/wiki/Q4"]}',
    );
  });
});

describe("LocalBusiness and its building blocks keep the caller's key order", () => {
  it("createGeoCoordinatesSchema", () => {
    assert.equal(
      JSON.stringify(
        createGeoCoordinatesSchema({
          longitude: -0.097,
          latitude: "51.52",
          "@id": "https://example.com/#geo",
          elevation: "59 ft",
          postalCode: "EC1A 1AA",
          addressCountry: createCountrySchema("United Kingdom"),
          address: createPostalAddressSchema({ streetAddress: "1 Example Street" }),
        }),
      ),
      '{"@type":"GeoCoordinates","longitude":-0.097,"latitude":"51.52","@id":"https://example.com/#geo","elevation":"59 ft","postalCode":"EC1A 1AA","addressCountry":{"@type":"Country","name":"United Kingdom"},"address":{"@type":"PostalAddress","streetAddress":"1 Example Street"}}',
    );
  });

  it("createOpeningHoursSpecificationSchema", () => {
    assert.equal(
      JSON.stringify(
        createOpeningHoursSpecificationSchema({
          closes: "02:00",
          opens: "18:00",
          dayOfWeek: ["https://schema.org/Friday", "https://schema.org/PublicHolidays"],
          "@id": "https://example.com/#late-hours",
          validThrough: "2026-08-31",
          validFrom: "2026-06-01",
        }),
      ),
      '{"@type":"OpeningHoursSpecification","closes":"02:00","opens":"18:00","dayOfWeek":["https://schema.org/Friday","https://schema.org/PublicHolidays"],"@id":"https://example.com/#late-hours","validThrough":"2026-08-31","validFrom":"2026-06-01"}',
    );
  });

  it("createPlaceSchema with coordinates, a map, opening hours, a rating and reviews", () => {
    assert.equal(
      JSON.stringify(
        createPlaceSchema({
          geo: createGeoCoordinatesSchema({ latitude: 51.52, longitude: -0.097 }),
          name: "Example Park",
          hasMap: "https://example.com/park/map",
          review: [createReviewSchema({ reviewBody: "Quiet" })],
          openingHoursSpecification: createOpeningHoursSpecificationSchema({
            opens: "07:00",
            closes: "20:00",
          }),
          aggregateRating: createAggregateRatingSchema({ ratingValue: 4.7, ratingCount: 212 }),
        }),
      ),
      '{"@type":"Place","geo":{"@type":"GeoCoordinates","latitude":51.52,"longitude":-0.097},"name":"Example Park","hasMap":"https://example.com/park/map","review":[{"@type":"Review","reviewBody":"Quiet"}],"openingHoursSpecification":{"@type":"OpeningHoursSpecification","opens":"07:00","closes":"20:00"},"aggregateRating":{"@type":"AggregateRating","ratingValue":4.7,"ratingCount":212}}',
    );
  });

  it("createOrganizationSchema with a rating and reviews", () => {
    assert.equal(
      JSON.stringify(
        createOrganizationSchema({
          review: [createReviewSchema({ reviewBody: "Fast replies" })],
          name: "Example Corp",
          aggregateRating: createAggregateRatingSchema({ ratingValue: 4.2, reviewCount: 57 }),
        }),
      ),
      '{"@type":"Organization","review":[{"@type":"Review","reviewBody":"Fast replies"}],"name":"Example Corp","aggregateRating":{"@type":"AggregateRating","ratingValue":4.2,"reviewCount":57}}',
    );
  });

  it("createLocalBusinessSchema with every field", () => {
    assert.equal(
      JSON.stringify(
        createLocalBusinessSchema({
          "@id": "https://cafe.example.com/#cafe",
          "@type": "CafeOrCoffeeShop",
          priceRange: "££",
          name: "Example Café",
          alternateName: "The Example",
          legalName: "Example Café Ltd",
          url: "https://cafe.example.com",
          logo: "https://cafe.example.com/logo.png",
          description: "Coffee and cake",
          location: createPlaceSchema({ name: "Example Arcade" }),
          address: [
            createPostalAddressSchema({ streetAddress: "1 Example Street" }),
            "2 Example Street, London",
          ],
          contactPoint: createContactPointSchema({ contactType: "bookings" }),
          email: "hello@cafe.example.com",
          telephone: "+44-20-7946-0000",
          geo: createGeoCoordinatesSchema({ latitude: 51.52, longitude: -0.097 }),
          hasMap: "https://cafe.example.com/map",
          openingHours: ["Mo-Fr 07:30-18:00", "Sa 09:00-16:00"],
          openingHoursSpecification: [
            createOpeningHoursSpecificationSchema({
              dayOfWeek: "https://schema.org/Saturday",
              opens: "09:00",
              closes: "16:00",
            }),
            createOpeningHoursSpecificationSchema({ dayOfWeek: "https://schema.org/Sunday" }),
          ],
          paymentAccepted: ["Cash", "Credit Card"],
          currenciesAccepted: ["GBP", "EUR"],
          aggregateRating: createAggregateRatingSchema({ ratingValue: 4.8, reviewCount: 31 }),
          review: createReviewSchema({ reviewBody: "Good coffee" }),
          sameAs: ["https://www.wikidata.org/wiki/Q5"],
        }),
      ),
      '{"@type":"CafeOrCoffeeShop","@id":"https://cafe.example.com/#cafe","priceRange":"££","name":"Example Café","alternateName":"The Example","legalName":"Example Café Ltd","url":"https://cafe.example.com","logo":"https://cafe.example.com/logo.png","description":"Coffee and cake","location":{"@type":"Place","name":"Example Arcade"},"address":[{"@type":"PostalAddress","streetAddress":"1 Example Street"},"2 Example Street, London"],"contactPoint":{"@type":"ContactPoint","contactType":"bookings"},"email":"hello@cafe.example.com","telephone":"+44-20-7946-0000","geo":{"@type":"GeoCoordinates","latitude":51.52,"longitude":-0.097},"hasMap":"https://cafe.example.com/map","openingHours":["Mo-Fr 07:30-18:00","Sa 09:00-16:00"],"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":"https://schema.org/Saturday","opens":"09:00","closes":"16:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":"https://schema.org/Sunday"}],"paymentAccepted":["Cash","Credit Card"],"currenciesAccepted":["GBP","EUR"],"aggregateRating":{"@type":"AggregateRating","ratingValue":4.8,"reviewCount":31},"review":{"@type":"Review","reviewBody":"Good coffee"},"sameAs":["https://www.wikidata.org/wiki/Q5"]}',
    );
  });
});

describe("subtypes take their parent's fields in the caller's key order", () => {
  it("createProfilePageSchema with WebPage's fields", () => {
    assert.equal(
      JSON.stringify(
        createProfilePageSchema({
          name: "About Ada",
          description: "Who Ada is",
          inLanguage: "en",
          breadcrumb: createNodeRef("https://example.com/about#breadcrumb"),
          mainEntity: createNodeRef("https://example.com/#person"),
          primaryImageOfPage: createNodeRef("https://example.com/about#primaryimage"),
          datePublished: "2026-01-01",
          about: createNodeRef("https://example.com/#person"),
        }),
      ),
      '{"@type":"ProfilePage","name":"About Ada","description":"Who Ada is","inLanguage":"en","breadcrumb":{"@id":"https://example.com/about#breadcrumb"},"mainEntity":{"@id":"https://example.com/#person"},"primaryImageOfPage":{"@id":"https://example.com/about#primaryimage"},"datePublished":"2026-01-01","about":{"@id":"https://example.com/#person"}}',
    );
  });

  it("createCollectionPageSchema with WebPage's fields", () => {
    assert.equal(
      JSON.stringify(
        createCollectionPageSchema({
          breadcrumb: "Home > Blog",
          name: "Blog",
          url: "https://example.com/blog",
          dateModified: "2026-01-02",
          datePublished: "2026-01-01",
          primaryImageOfPage: createImageObjectSchema({ contentUrl: "https://example.com/a.jpg" }),
          mainEntity: createItemListSchema([]),
          about: [
            createDefinedTermSchema({ name: "TypeScript" }),
            createNodeRef("https://example.com/#person"),
          ],
        }),
      ),
      '{"@type":"CollectionPage","breadcrumb":"Home > Blog","name":"Blog","url":"https://example.com/blog","dateModified":"2026-01-02","datePublished":"2026-01-01","primaryImageOfPage":{"@type":"ImageObject","contentUrl":"https://example.com/a.jpg"},"mainEntity":{"@type":"ItemList","numberOfItems":0,"itemListElement":[]},"about":[{"@type":"DefinedTerm","name":"TypeScript"},{"@id":"https://example.com/#person"}]}',
    );
  });

  it("the school factories with Organization's fields", () => {
    const options = {
      logo: "https://example.com/logo.png",
      name: "Example School",
      alternateName: "ES",
      legalName: "Example School Trust",
      description: "Teaches examples",
      address: createPostalAddressSchema({ addressLocality: "London" }),
      contactPoint: createContactPointSchema({ contactType: "admissions" }),
      telephone: "+44-20-7946-0000",
      email: "hello@example.com",
    };
    const cases: [unknown, string][] = [
      [createEducationalOrganizationSchema(options), "EducationalOrganization"],
      [createCollegeOrUniversitySchema(options), "CollegeOrUniversity"],
      [createHighSchoolSchema(options), "HighSchool"],
    ];
    for (const [schema, type] of cases) {
      assert.equal(
        JSON.stringify(schema),
        `{"@type":"${type}","logo":"https://example.com/logo.png","name":"Example School","alternateName":"ES","legalName":"Example School Trust","description":"Teaches examples","address":{"@type":"PostalAddress","addressLocality":"London"},"contactPoint":{"@type":"ContactPoint","contactType":"admissions"},"telephone":"+44-20-7946-0000","email":"hello@example.com"}`,
      );
    }
  });

  it("the school factories with Place's fields", () => {
    const options = {
      openingHoursSpecification: createOpeningHoursSpecificationSchema({ opens: "08:00" }),
      name: "Example School",
      hasMap: "https://example.com/map",
      geo: createGeoCoordinatesSchema({ latitude: 51.52, longitude: -0.097 }),
    };
    const cases: [unknown, string][] = [
      [createEducationalOrganizationSchema(options), "EducationalOrganization"],
      [createCollegeOrUniversitySchema(options), "CollegeOrUniversity"],
      [createHighSchoolSchema(options), "HighSchool"],
    ];
    for (const [schema, type] of cases) {
      assert.equal(
        JSON.stringify(schema),
        `{"@type":"${type}","openingHoursSpecification":{"@type":"OpeningHoursSpecification","opens":"08:00"},"name":"Example School","hasMap":"https://example.com/map","geo":{"@type":"GeoCoordinates","latitude":51.52,"longitude":-0.097}}`,
      );
    }
  });

  it("createPostalAddressSchema with ContactPoint's fields", () => {
    assert.equal(
      JSON.stringify(
        createPostalAddressSchema({
          contactType: "office",
          streetAddress: "1 Example Street",
          url: "https://example.com/office",
          telephone: "+44-20-7946-0000",
          email: "office@example.com",
          availableLanguage: ["en", "fr"],
          areaServed: createCountrySchema("United Kingdom"),
        }),
      ),
      '{"@type":"PostalAddress","contactType":"office","streetAddress":"1 Example Street","url":"https://example.com/office","telephone":"+44-20-7946-0000","email":"office@example.com","availableLanguage":["en","fr"],"areaServed":{"@type":"Country","name":"United Kingdom"}}',
    );
  });
});

describe("positional factories take an optional @id", () => {
  const id = "https://example.com/#node";

  it("emits @id right after @type", () => {
    assert.equal(
      JSON.stringify(createPlaceSchema("London", "GB", { "@id": id })),
      `{"@type":"Place","@id":"${id}","address":{"@type":"PostalAddress","addressLocality":"London","addressCountry":"GB"}}`,
    );
    assert.equal(
      JSON.stringify(createCountrySchema("United Kingdom", { "@id": id })),
      `{"@type":"Country","@id":"${id}","name":"United Kingdom"}`,
    );
    assert.equal(
      JSON.stringify(createBreadcrumbListSchema([{ name: "Home" }], { "@id": id })),
      `{"@type":"BreadcrumbList","@id":"${id}","itemListElement":[{"@type":"ListItem","position":1,"name":"Home"}]}`,
    );
    assert.equal(
      JSON.stringify(createItemListSchema(["https://a.test"], { "@id": id })),
      `{"@type":"ItemList","@id":"${id}","numberOfItems":1,"itemListElement":[{"@type":"ListItem","position":1,"item":"https://a.test"}]}`,
    );
    assert.equal(
      JSON.stringify(createUrlItemListSchema(["https://a.test"], { "@id": id })),
      `{"@type":"ItemList","@id":"${id}","numberOfItems":1,"itemListElement":[{"@type":"ListItem","position":1,"url":"https://a.test"}]}`,
    );
  });

  it("adds no @id key without one, even for an explicit undefined", () => {
    for (const options of [undefined, {}, { "@id": undefined }]) {
      const nodes = [
        createPlaceSchema("London", "GB", options),
        createCountrySchema("United Kingdom", options),
        createBreadcrumbListSchema([{ name: "Home" }], options),
        createItemListSchema(["https://a.test"], options),
        createUrlItemListSchema(["https://a.test"], options),
      ];
      for (const node of nodes) assert.ok(!("@id" in node));
    }
  });
});

describe("the fields that creative works, events, organizations and places share keep the caller's key order", () => {
  // Each creative work takes the same three fields, here before and after its required ones
  const site = createNodeRef("https://example.com/#website");
  const topic = createDefinedTermSchema({ name: "Engines" });
  const ada = createPersonSchema({ name: "Ada" });
  const mentions = [ada, createNodeRef("https://example.com/#engine")];
  const mentionsJson =
    '"mentions":[{"@type":"Person","name":"Ada"},{"@id":"https://example.com/#engine"}]';
  const aboutJson = '"about":{"@type":"DefinedTerm","name":"Engines"}';
  const isPartOfJson = '"isPartOf":{"@id":"https://example.com/#website"}';

  const cases: [string, () => unknown, string][] = [
    [
      "createWebSiteSchema",
      () => createWebSiteSchema({ mentions, name: "n", about: topic, url: "u", isPartOf: site }),
      `{"@type":"WebSite",${mentionsJson},"name":"n",${aboutJson},"url":"u",${isPartOfJson}}`,
    ],
    [
      "createSoftwareApplicationSchema",
      () => createSoftwareApplicationSchema({ mentions, about: topic, name: "n", isPartOf: site }),
      `{"@type":"SoftwareApplication",${mentionsJson},${aboutJson},"name":"n",${isPartOfJson}}`,
    ],
    [
      "createSoftwareSourceCodeSchema",
      () => createSoftwareSourceCodeSchema({ mentions, about: topic, name: "n", isPartOf: site }),
      `{"@type":"SoftwareSourceCode",${mentionsJson},${aboutJson},"name":"n",${isPartOfJson}}`,
    ],
    [
      "createImageObjectSchema",
      () => createImageObjectSchema({ mentions, about: topic, contentUrl: "u", isPartOf: site }),
      `{"@type":"ImageObject",${mentionsJson},${aboutJson},"contentUrl":"u",${isPartOfJson}}`,
    ],
    [
      "createReviewSchema",
      () => createReviewSchema({ mentions, about: topic, reviewBody: "b", isPartOf: site }),
      `{"@type":"Review",${mentionsJson},${aboutJson},"reviewBody":"b",${isPartOfJson}}`,
    ],
    [
      "createEducationalCredentialSchema",
      () =>
        createEducationalCredentialSchema({ mentions, about: topic, name: "n", isPartOf: site }),
      `{"@type":"EducationalOccupationalCredential",${mentionsJson},${aboutJson},"name":"n",${isPartOfJson}}`,
    ],
    [
      "createWebPageSchema with mentions",
      () => createWebPageSchema({ mentions, "@id": "u", about: topic }),
      `{"@type":"WebPage",${mentionsJson},"@id":"u",${aboutJson}}`,
    ],
    [
      "createProfilePageSchema with WebPage's mentions",
      () => createProfilePageSchema({ mentions, mainEntity: ada }),
      `{"@type":"ProfilePage",${mentionsJson},"mainEntity":{"@type":"Person","name":"Ada"}}`,
    ],
    [
      "createCollectionPageSchema with WebPage's mentions",
      () => createCollectionPageSchema({ mentions, url: "u", mainEntity: site, name: "n" }),
      `{"@type":"CollectionPage",${mentionsJson},"url":"u","mainEntity":{"@id":"https://example.com/#website"},"name":"n"}`,
    ],
    [
      "createBlogSchema with mentions",
      () => createBlogSchema({ mentions, name: "n" }),
      `{"@type":"Blog",${mentionsJson},"name":"n"}`,
    ],
    [
      "createEventSchema with about",
      () => createEventSchema({ about: topic, name: "n" }),
      `{"@type":"Event",${aboutJson},"name":"n"}`,
    ],
  ];
  for (const [name, build, expected] of cases) {
    it(name, () => {
      assert.equal(JSON.stringify(build()), expected);
    });
  }

  it("image on organizations and places, and on the types that are both", () => {
    const image = [
      createImageObjectSchema({ contentUrl: "https://example.com/a.jpg" }),
      "https://example.com/b.jpg",
    ];
    const factories: [(options: { name: string; image: typeof image }) => unknown, string][] = [
      [createOrganizationSchema, "Organization"],
      [createPlaceSchema, "Place"],
      [createLocalBusinessSchema, "LocalBusiness"],
      [createEducationalOrganizationSchema, "EducationalOrganization"],
      [createCollegeOrUniversitySchema, "CollegeOrUniversity"],
      [createHighSchoolSchema, "HighSchool"],
    ];
    for (const [create, type] of factories) {
      assert.equal(
        JSON.stringify(create({ image, name: "n" })),
        `{"@type":"${type}","image":[{"@type":"ImageObject","contentUrl":"https://example.com/a.jpg"},"https://example.com/b.jpg"],"name":"n"}`,
      );
    }
  });
});
