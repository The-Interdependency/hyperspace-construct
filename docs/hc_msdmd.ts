import { defineMsdmdCollectionV2, mergeMsdmdFactChunks } from "./msdmd-collection";

export default defineMsdmdCollectionV2({
  "capabilities": [
    "native-facts",
    "supplemental-msdmd-blocks",
    "source-qualified-identities",
    "duplicate-id-diagnostics",
    "discovery-accounting"
  ],
  "conflicts": [],
  "coverage": {
    "block_adoption": {
      "BOUNDARIES": 0,
      "CAPABILITIES": 0,
      "CHECKS": 0,
      "CONTRACTS": 2,
      "DEPENDENCIES": 0,
      "DOCS": 0,
      "FRONTEND_META": 0,
      "LLMS": 0,
      "MODULE_BUILD": 0,
      "OWNERS": 0
    },
    "denominator": {
      "count": 13,
      "kind": "discovered-files"
    },
    "excluded_files": 0,
    "excluded_subtrees": 13,
    "information_availability": "not-evaluated-without-obligation-policy",
    "invalid_files": 0,
    "native_facts": 446,
    "partial_files": 1,
    "required_sources": [
      "src/model.js",
      "web/app.js"
    ],
    "supplemental_declarations": 6,
    "supported_files": 10,
    "unreadable_files": 0,
    "unsupported_files": 2,
    "verified_behavior": "not-evaluated"
  },
  "declarations": [
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#block/CONTRACTS/atomic_mutation",
      "block": "CONTRACTS",
      "fields": {
        "summary": "Invalid text, context, definition or nested-frame input leaves the previous workspace unchanged."
      },
      "file": "src/model.js",
      "id": "atomic_mutation",
      "origin": "msdmd-block",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "pointer": "block:CONTRACTS/id:atomic_mutation"
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared"
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#block/CONTRACTS/nested_frames",
      "block": "CONTRACTS",
      "fields": {
        "summary": "Every nested frame has exactly one parent circle; imports reject missing attachments and cycles."
      },
      "file": "src/model.js",
      "id": "nested_frames",
      "origin": "msdmd-block",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "pointer": "block:CONTRACTS/id:nested_frames"
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared"
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#block/CONTRACTS/retained_closure",
      "block": "CONTRACTS",
      "fields": {
        "summary": "Closing changes the local geometric scale only; point identities, interiors and child attachments survive reopening."
      },
      "file": "src/model.js",
      "id": "retained_closure",
      "origin": "msdmd-block",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "pointer": "block:CONTRACTS/id:retained_closure"
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared"
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#block/CONTRACTS/source_distinctions",
      "block": "CONTRACTS",
      "fields": {
        "summary": "Original code points, order and case are retained; characters outside the carrier remain explicitly unplaced."
      },
      "file": "src/model.js",
      "id": "source_distinctions",
      "origin": "msdmd-block",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "pointer": "block:CONTRACTS/id:source_distinctions"
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared"
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#block/CONTRACTS/validated_import",
      "block": "CONTRACTS",
      "fields": {
        "summary": "Validate before replacing current state; failed imports leave it intact."
      },
      "file": "web/app.js",
      "id": "validated_import",
      "origin": "msdmd-block",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "pointer": "block:CONTRACTS/id:validated_import"
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared"
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#block/CONTRACTS/whole_fold",
      "block": "CONTRACTS",
      "fields": {
        "summary": "Apply native foldScale to all glyphs, definition interiors and nested attachments."
      },
      "file": "web/app.js",
      "id": "whole_fold",
      "origin": "msdmd-block",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "pointer": "block:CONTRACTS/id:whole_fold"
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared"
    }
  ],
  "diagnostics": [
    {
      "code": "unrecognized_license_text",
      "message": "license identifier remains hmmm",
      "reader_id": "license-text",
      "severity": "warning",
      "source": {
        "content_sha256": "34bd7acc7b46721bcdb388a0c0a745eb74df2c2bae476b44ec626a284433d840",
        "file": "LICENSE",
        "location": {
          "pointer": "document"
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "status": "ambiguous"
    }
  ],
  "discovery": [
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/.agents/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/.git/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/.mypy_cache/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/.pytest_cache/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/.skill-lib/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/.tox/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/.venv/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/__pycache__/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/build/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/dist/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/node_modules/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/target/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "subtree",
      "file": "**/venv/**",
      "reader_ids": [],
      "reason": "configured-subtree",
      "status": "excluded"
    },
    {
      "content_sha256": "5a0270867b26c7ab0eb6f4fb2a689be9d36bd07e5fe37200396d16c2c1ad72ed",
      "entry_kind": "file",
      "file": ".gitignore",
      "reader_ids": [
        "gitignore-lines"
      ],
      "size": 21,
      "status": "supported"
    },
    {
      "content_sha256": "34bd7acc7b46721bcdb388a0c0a745eb74df2c2bae476b44ec626a284433d840",
      "entry_kind": "file",
      "file": "LICENSE",
      "reader_ids": [
        "license-text"
      ],
      "size": 1076,
      "status": "partial"
    },
    {
      "content_sha256": "8ae803a56b1e8478526dd1414193651fd6884f4d835fdf60d670edd8371cdeb0",
      "entry_kind": "file",
      "file": "README.md",
      "reader_ids": [
        "markdown-frontmatter"
      ],
      "size": 2144,
      "status": "supported"
    },
    {
      "content_sha256": "ac7ff9f0519f1f9b414aa9117c30c870fd3a84d41458d73ad9997a0dc11d8423",
      "entry_kind": "file",
      "file": "construction.json",
      "reader_ids": [
        "json-stdlib",
        "metadata-standards"
      ],
      "size": 3149,
      "status": "supported"
    },
    {
      "content_sha256": "3a3a61af8b06c4233d805ee713ddf98e982830976a9852afd5288ec3e4880a21",
      "entry_kind": "file",
      "file": "docs/generator-identity.json",
      "reader_ids": [
        "json-stdlib",
        "metadata-standards"
      ],
      "size": 798,
      "status": "supported"
    },
    {
      "content_sha256": "632b9c86d96ec287e1ff00ec468ab67e2c631fdc49d4e8d079ca88ed4897fa92",
      "entry_kind": "file",
      "file": "docs/metadata.md",
      "reader_ids": [
        "markdown-frontmatter"
      ],
      "size": 1128,
      "status": "supported"
    },
    {
      "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
      "entry_kind": "file",
      "file": "docs/msdmd-collection.ts",
      "reader_ids": [
        "typescript-compiler",
        "msdmd-ratios"
      ],
      "size": 7486,
      "status": "supported"
    },
    {
      "content_sha256": "6faf3883e5ee4c73fea8a1c9db2733e19fa5608767971a11aa2bf1ca5eedc625",
      "entry_kind": "file",
      "file": "docs/validation.md",
      "reader_ids": [
        "markdown-frontmatter"
      ],
      "size": 3570,
      "status": "supported"
    },
    {
      "content_sha256": "a4ae197cf8106bb14d0780fcef7faf82b509d4a44ca713aff4b028e5f4880d4f",
      "entry_kind": "file",
      "file": "docs/work-graph.json",
      "reader_ids": [
        "json-stdlib",
        "metadata-standards"
      ],
      "size": 1156,
      "status": "supported"
    },
    {
      "content_sha256": "hmmm",
      "entry_kind": "output",
      "file": "hyperspace-construct_msdmd.ts",
      "reader_ids": [],
      "reason": "generated-collection-output",
      "status": "excluded"
    },
    {
      "content_sha256": "67d442bc8fa24ccda3b58bc45e5eec5e46e4484028ff47e3d19ea0f55a970512",
      "entry_kind": "file",
      "file": "index.html",
      "reader_ids": [],
      "size": 6702,
      "status": "unsupported"
    },
    {
      "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
      "entry_kind": "file",
      "file": "src/model.js",
      "reader_ids": [
        "typescript-compiler"
      ],
      "size": 18911,
      "status": "supported"
    },
    {
      "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
      "entry_kind": "file",
      "file": "web/app.js",
      "reader_ids": [
        "typescript-compiler"
      ],
      "size": 15354,
      "status": "supported"
    },
    {
      "content_sha256": "1a49153a77a50711c2d3383a827e03cab2c58e29a76234c8b96119f4643b89d8",
      "entry_kind": "file",
      "file": "web/style.css",
      "reader_ids": [],
      "size": 14228,
      "status": "unsupported"
    }
  ],
  "edges": [
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/JsonPrimitive%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/JsonValue%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MSDMD_COLLECTION_HELPER_VERSION%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdBlockName%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollection%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclaration%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdge%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdFieldMap%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGap%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollection%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollectionV2%230"
    },
    {
      "from": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
      "kind": "exports",
      "standing": "syntactically-observed",
      "target_resolution": "external-or-unresolved",
      "to": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/mergeMsdmdFactChunks%230"
    }
  ],
  "facts": mergeMsdmdFactChunks(
  [
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/.gitignore#subject/path-rule/rule%3A1/fact/ignore-rule/lines%3A1-1/.DS_Store",
      "convention": {
        "dialect": "gitignore",
        "namespace": "git.ignore",
        "version": "gitignore current documented grammar"
      },
      "extraction": {
        "configuration_sha256": "30d4bfb164b0a38e8bf63c67b5d8e7f8178dbae9db6e1378d8d79c4e35a0c1d6",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "gitignore-lines",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "ignore-rule",
      "native": {
        "id": ".DS_Store",
        "value": {
          "anchored": false,
          "directory_only": false,
          "negated": false,
          "order": 1,
          "pattern": ".DS_Store"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5a0270867b26c7ab0eb6f4fb2a689be9d36bd07e5fe37200396d16c2c1ad72ed",
        "file": ".gitignore",
        "location": {
          "end_line": 1,
          "start_line": 1
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/.gitignore#subject/path-rule/rule%3A1",
        "identity": "rule:1",
        "scope": "path-rule"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/.gitignore#subject/path-rule/rule%3A2/fact/ignore-rule/lines%3A2-2/%2A.tmp",
      "convention": {
        "dialect": "gitignore",
        "namespace": "git.ignore",
        "version": "gitignore current documented grammar"
      },
      "extraction": {
        "configuration_sha256": "30d4bfb164b0a38e8bf63c67b5d8e7f8178dbae9db6e1378d8d79c4e35a0c1d6",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "gitignore-lines",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "ignore-rule",
      "native": {
        "id": "*.tmp",
        "value": {
          "anchored": false,
          "directory_only": false,
          "negated": false,
          "order": 2,
          "pattern": "*.tmp"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5a0270867b26c7ab0eb6f4fb2a689be9d36bd07e5fe37200396d16c2c1ad72ed",
        "file": ".gitignore",
        "location": {
          "end_line": 2,
          "start_line": 2
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/.gitignore#subject/path-rule/rule%3A2",
        "identity": "rule:2",
        "scope": "path-rule"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/.gitignore#subject/path-rule/rule%3A3/fact/ignore-rule/lines%3A3-3/.qa%2F",
      "convention": {
        "dialect": "gitignore",
        "namespace": "git.ignore",
        "version": "gitignore current documented grammar"
      },
      "extraction": {
        "configuration_sha256": "30d4bfb164b0a38e8bf63c67b5d8e7f8178dbae9db6e1378d8d79c4e35a0c1d6",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "gitignore-lines",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "ignore-rule",
      "native": {
        "id": ".qa/",
        "value": {
          "anchored": false,
          "directory_only": true,
          "negated": false,
          "order": 3,
          "pattern": ".qa/"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5a0270867b26c7ab0eb6f4fb2a689be9d36bd07e5fe37200396d16c2c1ad72ed",
        "file": ".gitignore",
        "location": {
          "end_line": 3,
          "start_line": 3
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/.gitignore#subject/path-rule/rule%3A3",
        "identity": "rule:3",
        "scope": "path-rule"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/LICENSE#subject/document/LICENSE/fact/license-declaration/document",
      "convention": {
        "dialect": "license-text",
        "namespace": "license.text",
        "version": "detector v1"
      },
      "extraction": {
        "configuration_sha256": "0df88ba5528297545698e1918e76fae88a00e98aa58186fb3204604df96989b8",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "license-text",
        "reader_version": "1.0.0",
        "support": "partial"
      },
      "kind": "license-declaration",
      "native": {
        "id": null,
        "value": {
          "detection_method": "unrecognized-text",
          "expression": "hmmm",
          "legal_interpretation": "not-performed",
          "text": "source-reference"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "34bd7acc7b46721bcdb388a0c0a745eb74df2c2bae476b44ec626a284433d840",
        "file": "LICENSE",
        "location": {
          "pointer": "document"
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "derived",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/LICENSE#subject/document/LICENSE",
        "identity": "LICENSE",
        "scope": "document"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/construction.json#subject/document/construction.json/fact/structured-document/lines%3A%3F-%3F",
      "convention": {
        "dialect": "json",
        "namespace": "json.document",
        "version": "RFC 8259"
      },
      "extraction": {
        "configuration_sha256": "894d1c62fa05bbff60211e5b2d50e7557433c32ad26c40b55e701ddd904cdcaa",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "json-stdlib",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "structured-document",
      "native": {
        "id": null,
        "value": {
          "boundaries": {
            "account_access": "none",
            "network": "none",
            "persistence": "source and examples are versioned in Git; working views are browser-local and exportable as JSON; no claim of cloud backup",
            "runtime_dependencies": [],
            "unplaced_characters": "retain the original character and occurrence; display as unplaced rather than normalize or discard"
          },
          "capacity": {
            "definitions_per_frame": 32,
            "maximum_context_scale": 32,
            "nested_frames": 64,
            "source_code_points": 500,
            "workspace_import_bytes": 8388608
          },
          "display_choices": {
            "carrier_order": "SPACE followed by a-z, clockwise; layout choice, not a newly asserted language law",
            "circle_positions": "intersecting SVG layout; no semantic equivalence inferred from intersection",
            "fold_scale": {
              "$type": "json-number",
              "lexeme": "0.16"
            },
            "marks_inventory": "ASCII decimal digits and Unicode-category ASCII punctuation",
            "operator_inventory": "ASCII symbols; a display inventory, not a complete semantic operator ontology"
          },
          "hmmm": [
            "complete English corpus and closed glossary",
            "semantic interpretation through the full HC construction",
            "complete punctuation and grammar rules",
            "audio and video circles are reserved for later work"
          ],
          "implementation": {
            "index.html": "standalone entry point; directly openable without a build or server",
            "src/model.js": "source-owned frame, circle, glyph geometry and reversible fold transforms",
            "web/app.js": "binds model operations to the first-five-circle display",
            "web/style.css": "responsive local styling"
          },
          "name": "hyperspace-construct",
          "purpose": "A dependency-free, five-circle geometric interface with retained, independently foldable contents and recursive nesting.",
          "rollback": "revert the source commit and republish the previous Site version",
          "rollout": "new HC entry point and an additional link from the existing private fieldbook; prior fieldbook interactions remain available",
          "scope": {
            "active_circles": [
              "letters",
              "marks",
              "operators",
              "context",
              "definitions"
            ],
            "inference": false,
            "reserved": [
              "audio",
              "video"
            ]
          },
          "specified": {
            "central_bearings": 27,
            "central_contents": "26 lowercase letters and SPACE",
            "closure": "fold into a retained whole and reopen without losing interiors or attachments",
            "context": "a variable-scale context window on a fourth circle",
            "definitions": "definitions on a fifth circle",
            "marks": "punctuation and digits on an intersecting circle",
            "nesting": "each circle can contain a nested five-circle frame",
            "operators": "operator symbols on a third circle"
          },
          "validation": [
            "27 central bearings",
            "independent close/reopen retains content and attachment identity",
            "nested frame survives parent folding",
            "context scale changes its visible window without deleting source",
            "definition text retained and nested",
            "JSON export/import roundtrip",
            "malformed import rejected without changing current state",
            "desktop and phone display"
          ],
          "version": "0.1.0"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "ac7ff9f0519f1f9b414aa9117c30c870fd3a84d41458d73ad9997a0dc11d8423",
        "file": "construction.json",
        "location": {
          "pointer": ""
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/construction.json#subject/document/construction.json",
        "identity": "construction.json",
        "scope": "document"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/generator-identity.json#subject/document/docs%2Fgenerator-identity.json/fact/structured-document/lines%3A%3F-%3F",
      "convention": {
        "dialect": "json",
        "namespace": "json.document",
        "version": "RFC 8259"
      },
      "extraction": {
        "configuration_sha256": "894d1c62fa05bbff60211e5b2d50e7557433c32ad26c40b55e701ddd904cdcaa",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "json-stdlib",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "structured-document",
      "native": {
        "id": null,
        "value": {
          "node": "v24.24.0",
          "python": "3.12",
          "python_modules": {
            "docstring_parser": "absent",
            "pyyaml": "absent",
            "tree_sitter": "absent",
            "tree_sitter_c": "absent",
            "tree_sitter_cpp": "absent",
            "tree_sitter_go": "absent",
            "tree_sitter_java": "absent",
            "tree_sitter_rust": "absent",
            "yaml": "sha256:80a15d0fce7f5197dcefcc2b9d7572f86c29933626e76ccf917b1bf00cc6b45b"
          },
          "python_packages": {
            "PyYAML": "6.0.3",
            "docstring-parser": "absent",
            "tree-sitter": "absent",
            "tree-sitter-c": "absent",
            "tree-sitter-cpp": "absent",
            "tree-sitter-go": "absent",
            "tree-sitter-java": "absent",
            "tree-sitter-rust": "absent"
          },
          "source_sha256": "e426b4f083c97798529b2f04f090830367822f51e798aae26d4a673d51dc702c",
          "typescript": "5.8.3"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "3a3a61af8b06c4233d805ee713ddf98e982830976a9852afd5288ec3e4880a21",
        "file": "docs/generator-identity.json",
        "location": {
          "pointer": ""
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/generator-identity.json#subject/document/docs%2Fgenerator-identity.json",
        "identity": "docs/generator-identity.json",
        "scope": "document"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/calls_definitions%5B1%5D/fact/composition-ratio/lines%3A1-1/calls_definitions",
      "convention": {
        "dialect": "line-comment://",
        "namespace": "msdmd.ratios-line",
        "version": "named ratios line v1"
      },
      "extraction": {
        "configuration_sha256": "845819620aa224e67b08544dbe57bcf9b3ae5aff62a2c67899c412579aad9a64",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "msdmd-ratios",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "composition-ratio",
      "native": {
        "id": "calls_definitions",
        "value": {
          "occurrence": 1,
          "ratio": "calls_definitions",
          "value": "hmmm"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 1,
          "start_line": 1
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/calls_definitions%5B1%5D",
        "identity": "calls_definitions[1]",
        "scope": "file"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/calls_definitions%5B2%5D/fact/composition-ratio/lines%3A266-266/calls_definitions",
      "convention": {
        "dialect": "line-comment://",
        "namespace": "msdmd.ratios-line",
        "version": "named ratios line v1"
      },
      "extraction": {
        "configuration_sha256": "845819620aa224e67b08544dbe57bcf9b3ae5aff62a2c67899c412579aad9a64",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "msdmd-ratios",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "composition-ratio",
      "native": {
        "id": "calls_definitions",
        "value": {
          "occurrence": 2,
          "ratio": "calls_definitions",
          "value": "hmmm"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 266,
          "start_line": 266
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/calls_definitions%5B2%5D",
        "identity": "calls_definitions[2]",
        "scope": "file"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/imports_exports%5B1%5D/fact/composition-ratio/lines%3A1-1/imports_exports",
      "convention": {
        "dialect": "line-comment://",
        "namespace": "msdmd.ratios-line",
        "version": "named ratios line v1"
      },
      "extraction": {
        "configuration_sha256": "845819620aa224e67b08544dbe57bcf9b3ae5aff62a2c67899c412579aad9a64",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "msdmd-ratios",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "composition-ratio",
      "native": {
        "id": "imports_exports",
        "value": {
          "occurrence": 1,
          "ratio": "imports_exports",
          "value": "hmmm"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 1,
          "start_line": 1
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/imports_exports%5B1%5D",
        "identity": "imports_exports[1]",
        "scope": "file"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/imports_exports%5B2%5D/fact/composition-ratio/lines%3A266-266/imports_exports",
      "convention": {
        "dialect": "line-comment://",
        "namespace": "msdmd.ratios-line",
        "version": "named ratios line v1"
      },
      "extraction": {
        "configuration_sha256": "845819620aa224e67b08544dbe57bcf9b3ae5aff62a2c67899c412579aad9a64",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "msdmd-ratios",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "composition-ratio",
      "native": {
        "id": "imports_exports",
        "value": {
          "occurrence": 2,
          "ratio": "imports_exports",
          "value": "hmmm"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 266,
          "start_line": 266
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/imports_exports%5B2%5D",
        "identity": "imports_exports[2]",
        "scope": "file"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/loc_comments%5B1%5D/fact/composition-ratio/lines%3A1-1/loc_comments",
      "convention": {
        "dialect": "line-comment://",
        "namespace": "msdmd.ratios-line",
        "version": "named ratios line v1"
      },
      "extraction": {
        "configuration_sha256": "845819620aa224e67b08544dbe57bcf9b3ae5aff62a2c67899c412579aad9a64",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "msdmd-ratios",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "composition-ratio",
      "native": {
        "id": "loc_comments",
        "value": {
          "occurrence": 1,
          "ratio": "loc_comments",
          "value": "hmmm"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 1,
          "start_line": 1
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/loc_comments%5B1%5D",
        "identity": "loc_comments[1]",
        "scope": "file"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/loc_comments%5B2%5D/fact/composition-ratio/lines%3A266-266/loc_comments",
      "convention": {
        "dialect": "line-comment://",
        "namespace": "msdmd.ratios-line",
        "version": "named ratios line v1"
      },
      "extraction": {
        "configuration_sha256": "845819620aa224e67b08544dbe57bcf9b3ae5aff62a2c67899c412579aad9a64",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "msdmd-ratios",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "composition-ratio",
      "native": {
        "id": "loc_comments",
        "value": {
          "occurrence": 2,
          "ratio": "loc_comments",
          "value": "hmmm"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 266,
          "start_line": 266
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/file/loc_comments%5B2%5D",
        "identity": "loc_comments[2]",
        "scope": "file"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A1-1/0",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "0",
        "value": {
          "attachment": "module-trivia",
          "end_line": 1,
          "identity": null,
          "owner": null,
          "start_line": 1,
          "text": "// ratios: loc_comments=hmmm imports_exports=hmmm calls_definitions=hmmm"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 1,
          "start_line": 1
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A13-18/2",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "2",
        "value": {
          "attachment": "module-trivia",
          "end_line": 18,
          "identity": null,
          "owner": null,
          "start_line": 13,
          "text": "/**\n * Schema-2 shape revision of this helper. The collector refuses to write a\n * schema-2 artifact against a helper whose revision is older than it renders\n * (exit 4), so a stale vendored helper cannot fail tsc after regeneration.\n * Revision 1 adds `runtime-unavailable` reader runs and submodule ledger entries.\n */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 18,
          "start_line": 13
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A2-11/1",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "1",
        "value": {
          "attachment": "module-trivia",
          "end_line": 11,
          "identity": null,
          "owner": null,
          "start_line": 2,
          "text": "/**\n * Versioned TypeScript contracts for MSDMD collection points.\n *\n * Usage guidance:\n * - New native-capable generators call `defineMsdmdCollectionV2`.\n * - Existing block-only files may keep `defineMsdmdCollection` while they\n *   explicitly remain schema 1.\n * - Consumers must negotiate `schema_version`; schema 1 cannot represent\n *   native facts and must never receive a silent lossy projection.\n */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 11,
          "start_line": 2
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A253-253/7",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "7",
        "value": {
          "attachment": "module-trivia",
          "end_line": 253,
          "identity": null,
          "owner": null,
          "start_line": 253,
          "text": "/** Explicit compatibility helper for block-only schema-1 collection points. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 253,
          "start_line": 253
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A258-258/8",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "8",
        "value": {
          "attachment": "module-trivia",
          "end_line": 258,
          "identity": null,
          "owner": null,
          "start_line": 258,
          "text": "/** Native-capable schema-2 helper. Consumers must opt into this exact version. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 258,
          "start_line": 258
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A262-262/9",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "9",
        "value": {
          "attachment": "module-trivia",
          "end_line": 262,
          "identity": null,
          "owner": null,
          "start_line": 262,
          "text": "/** Keep large generated literals type-checkable without any/unknown casts. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 262,
          "start_line": 262
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A266-266/10",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "10",
        "value": {
          "attachment": "module-trivia",
          "end_line": 266,
          "identity": null,
          "owner": null,
          "start_line": 266,
          "text": "// ratios: loc_comments=hmmm imports_exports=hmmm calls_definitions=hmmm"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 266,
          "start_line": 266
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A39-39/3",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "3",
        "value": {
          "attachment": "module-trivia",
          "end_line": 39,
          "identity": null,
          "owner": null,
          "start_line": 39,
          "text": "/** Schema-1 block declaration retained only for explicit legacy consumers. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 39,
          "start_line": 39
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A61-61/4",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "4",
        "value": {
          "attachment": "module-trivia",
          "end_line": 61,
          "identity": null,
          "owner": null,
          "start_line": 61,
          "text": "/** Block-only schema. It cannot represent native facts. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 61,
          "start_line": 61
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts/fact/comment/lines%3A72-72/5",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "5",
        "value": {
          "attachment": "module-trivia",
          "end_line": 72,
          "identity": null,
          "owner": null,
          "start_line": 72,
          "text": "/** Explicit names retained for schema-1 source compatibility; never used for native facts. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 72,
          "start_line": 72
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/module/docs%2Fmsdmd-collection.ts",
        "identity": "docs/msdmd-collection.ts",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/JsonPrimitive%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "JsonPrimitive",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 21,
          "exported": true,
          "identity": "JsonPrimitive#0",
          "kind": "TypeAliasDeclaration",
          "name": "JsonPrimitive",
          "parameters": [],
          "qualified_name": "JsonPrimitive",
          "returns": "string | number | boolean | null",
          "start_line": 21
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 21,
          "start_line": 21
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/JsonPrimitive%230",
        "identity": "JsonPrimitive#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/JsonValue%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "JsonValue",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 22,
          "exported": true,
          "identity": "JsonValue#0",
          "kind": "TypeAliasDeclaration",
          "name": "JsonValue",
          "parameters": [],
          "qualified_name": "JsonValue",
          "returns": "JsonPrimitive | JsonValue[] | { [key: string]: JsonValue }",
          "start_line": 22
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 22,
          "start_line": 22
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/JsonValue%230",
        "identity": "JsonValue#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MSDMD_COLLECTION_HELPER_VERSION%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MSDMD_COLLECTION_HELPER_VERSION",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 19,
          "exported": true,
          "identity": "MSDMD_COLLECTION_HELPER_VERSION#0",
          "kind": "VariableDeclaration",
          "name": "MSDMD_COLLECTION_HELPER_VERSION",
          "parameters": [],
          "qualified_name": "MSDMD_COLLECTION_HELPER_VERSION",
          "returns": null,
          "start_line": 19
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 19,
          "start_line": 19
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MSDMD_COLLECTION_HELPER_VERSION%230",
        "identity": "MSDMD_COLLECTION_HELPER_VERSION#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MSDMD_COLLECTION_HELPER_VERSION%230/fact/documentation/0",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Versioned TypeScript contracts for MSDMD collection points.\n\nUsage guidance:\n- New native-capable generators call `defineMsdmdCollectionV2`.\n- Existing block-only files may keep `defineMsdmdCollection` while they\n  explicitly remain schema 1.\n- Consumers must negotiate `schema_version`; schema 1 cannot represent\n  native facts and must never receive a silent lossy projection.",
          "end_line": 11,
          "identity": "MSDMD_COLLECTION_HELPER_VERSION#0",
          "owner": "MSDMD_COLLECTION_HELPER_VERSION",
          "start_line": 2,
          "tags": [],
          "text": "/**\n * Versioned TypeScript contracts for MSDMD collection points.\n *\n * Usage guidance:\n * - New native-capable generators call `defineMsdmdCollectionV2`.\n * - Existing block-only files may keep `defineMsdmdCollection` while they\n *   explicitly remain schema 1.\n * - Consumers must negotiate `schema_version`; schema 1 cannot represent\n *   native facts and must never receive a silent lossy projection.\n */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 11,
          "start_line": 2
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MSDMD_COLLECTION_HELPER_VERSION%230",
        "identity": "MSDMD_COLLECTION_HELPER_VERSION#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MSDMD_COLLECTION_HELPER_VERSION%230/fact/documentation/1",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Schema-2 shape revision of this helper. The collector refuses to write a\nschema-2 artifact against a helper whose revision is older than it renders\n(exit 4), so a stale vendored helper cannot fail tsc after regeneration.\nRevision 1 adds `runtime-unavailable` reader runs and submodule ledger entries.",
          "end_line": 18,
          "identity": "MSDMD_COLLECTION_HELPER_VERSION#0",
          "owner": "MSDMD_COLLECTION_HELPER_VERSION",
          "start_line": 13,
          "tags": [],
          "text": "/**\n * Schema-2 shape revision of this helper. The collector refuses to write a\n * schema-2 artifact against a helper whose revision is older than it renders\n * (exit 4), so a stale vendored helper cannot fail tsc after regeneration.\n * Revision 1 adds `runtime-unavailable` reader runs and submodule ledger entries.\n */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 18,
          "start_line": 13
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MSDMD_COLLECTION_HELPER_VERSION%230",
        "identity": "MSDMD_COLLECTION_HELPER_VERSION#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdBlockName%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdBlockName",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 35,
          "exported": true,
          "identity": "MsdmdBlockName#0",
          "kind": "TypeAliasDeclaration",
          "name": "MsdmdBlockName",
          "parameters": [],
          "qualified_name": "MsdmdBlockName",
          "returns": "| \"DOCS\"\n  | \"CAPABILITIES\"\n  | \"DEPENDENCIES\"\n  | \"OWNERS\"\n  | \"CONTRACTS\"\n  | \"CHECKS\"\n  | \"MODULE_BUILD\"\n  | \"BOUNDARIES\"\n  | \"RATIOS\"\n  | \"LLMS\"\n  | \"FRONTEND_META\"",
          "start_line": 24
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 35,
          "start_line": 24
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdBlockName%230",
        "identity": "MsdmdBlockName#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollection%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdCollection",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 76,
          "exported": true,
          "identity": "MsdmdCollection#0",
          "kind": "TypeAliasDeclaration",
          "name": "MsdmdCollection",
          "parameters": [],
          "qualified_name": "MsdmdCollection",
          "returns": "MsdmdCollectionV1",
          "start_line": 76
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 76,
          "start_line": 76
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollection%230",
        "identity": "MsdmdCollection#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdCollectionV1",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 70,
          "exported": true,
          "identity": "MsdmdCollectionV1#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdCollectionV1",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV1",
          "returns": null,
          "start_line": 62
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 70,
          "start_line": 62
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1%230",
        "identity": "MsdmdCollectionV1#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1%230/fact/documentation/3",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Block-only schema. It cannot represent native facts.",
          "end_line": 61,
          "identity": "MsdmdCollectionV1#0",
          "owner": "MsdmdCollectionV1",
          "start_line": 61,
          "tags": [],
          "text": "/** Block-only schema. It cannot represent native facts. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 61,
          "start_line": 61
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1%230",
        "identity": "MsdmdCollectionV1#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.declarations%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV1.declarations",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 65,
          "exported": false,
          "identity": "MsdmdCollectionV1.declarations#0",
          "kind": "PropertySignature",
          "name": "declarations",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV1.declarations",
          "returns": "MsdmdDeclarationV1[]",
          "start_line": 65
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 65,
          "start_line": 65
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.declarations%230",
        "identity": "MsdmdCollectionV1.declarations#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.edges%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV1.edges",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 67,
          "exported": false,
          "identity": "MsdmdCollectionV1.edges#0",
          "kind": "PropertySignature",
          "name": "edges",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV1.edges",
          "returns": "MsdmdEdgeV1[]",
          "start_line": 67
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 67,
          "start_line": 67
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.edges%230",
        "identity": "MsdmdCollectionV1.edges#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.gaps%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV1.gaps",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 66,
          "exported": false,
          "identity": "MsdmdCollectionV1.gaps#0",
          "kind": "PropertySignature",
          "name": "gaps",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV1.gaps",
          "returns": "MsdmdGapV1[]",
          "start_line": 66
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 66,
          "start_line": 66
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.gaps%230",
        "identity": "MsdmdCollectionV1.gaps#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.generated_at%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV1.generated_at",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 68,
          "exported": false,
          "identity": "MsdmdCollectionV1.generated_at#0",
          "kind": "PropertySignature",
          "name": "generated_at",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV1.generated_at",
          "returns": "string",
          "start_line": 68
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 68,
          "start_line": 68
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.generated_at%230",
        "identity": "MsdmdCollectionV1.generated_at#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.repo%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV1.repo",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 64,
          "exported": false,
          "identity": "MsdmdCollectionV1.repo#0",
          "kind": "PropertySignature",
          "name": "repo",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV1.repo",
          "returns": "string",
          "start_line": 64
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 64,
          "start_line": 64
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.repo%230",
        "identity": "MsdmdCollectionV1.repo#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.schema_version%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV1.schema_version",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 63,
          "exported": false,
          "identity": "MsdmdCollectionV1.schema_version#0",
          "kind": "PropertySignature",
          "name": "schema_version",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV1.schema_version",
          "returns": "\"1.0.0\"",
          "start_line": 63
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 63,
          "start_line": 63
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.schema_version%230",
        "identity": "MsdmdCollectionV1.schema_version#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.source_commit%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV1.source_commit",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 69,
          "exported": false,
          "identity": "MsdmdCollectionV1.source_commit#0",
          "kind": "PropertySignature",
          "name": "source_commit",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV1.source_commit",
          "returns": "string",
          "start_line": 69
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 69,
          "start_line": 69
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV1.source_commit%230",
        "identity": "MsdmdCollectionV1.source_commit#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdCollectionV2",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 251,
          "exported": true,
          "identity": "MsdmdCollectionV2#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdCollectionV2",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2",
          "returns": null,
          "start_line": 209
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 251,
          "start_line": 209
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2%230",
        "identity": "MsdmdCollectionV2#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.capabilities%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.capabilities",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 212,
          "exported": false,
          "identity": "MsdmdCollectionV2.capabilities#0",
          "kind": "PropertySignature",
          "name": "capabilities",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.capabilities",
          "returns": "string[]",
          "start_line": 212
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 212,
          "start_line": 212
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.capabilities%230",
        "identity": "MsdmdCollectionV2.capabilities#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.conflicts%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.conflicts",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 233,
          "exported": false,
          "identity": "MsdmdCollectionV2.conflicts#0",
          "kind": "PropertySignature",
          "name": "conflicts",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.conflicts",
          "returns": "MsdmdConflict[]",
          "start_line": 233
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 233,
          "start_line": 233
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.conflicts%230",
        "identity": "MsdmdCollectionV2.conflicts#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 250,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage#0",
          "kind": "PropertySignature",
          "name": "coverage",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage",
          "returns": "{\n    denominator: { kind: \"discovered-files\"; count: number };\n    excluded_subtrees?: number;\n    required_sources?: string[];\n    supported_files: number;\n    partial_files: number;\n    unsupported_files: number;\n    invalid_files: number;\n    excluded_files: number;\n    unreadable_files: number;\n    native_facts: number;\n    supplemental_declarations: number;\n    block_adoption: Record<string, number>;\n    information_availability: \"not-evaluated-without-obligation-policy\" | \"policy-evaluated\";\n    verified_behavior: \"not-evaluated\";\n  }",
          "start_line": 235
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 250,
          "start_line": 235
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage%230",
        "identity": "MsdmdCollectionV2.coverage#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.block_adoption%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.block_adoption",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 247,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.block_adoption#0",
          "kind": "PropertySignature",
          "name": "block_adoption",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.block_adoption",
          "returns": "Record<string, number>",
          "start_line": 247
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 247,
          "start_line": 247
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.block_adoption%230",
        "identity": "MsdmdCollectionV2.coverage.block_adoption#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.denominator%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.denominator",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 236,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.denominator#0",
          "kind": "PropertySignature",
          "name": "denominator",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.denominator",
          "returns": "{ kind: \"discovered-files\"; count: number }",
          "start_line": 236
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 236,
          "start_line": 236
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.denominator%230",
        "identity": "MsdmdCollectionV2.coverage.denominator#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.denominator.count%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.denominator.count",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 236,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.denominator.count#0",
          "kind": "PropertySignature",
          "name": "count",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.denominator.count",
          "returns": "number",
          "start_line": 236
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 236,
          "start_line": 236
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.denominator.count%230",
        "identity": "MsdmdCollectionV2.coverage.denominator.count#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.denominator.kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.denominator.kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 236,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.denominator.kind#0",
          "kind": "PropertySignature",
          "name": "kind",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.denominator.kind",
          "returns": "\"discovered-files\"",
          "start_line": 236
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 236,
          "start_line": 236
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.denominator.kind%230",
        "identity": "MsdmdCollectionV2.coverage.denominator.kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.excluded_files%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.excluded_files",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 243,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.excluded_files#0",
          "kind": "PropertySignature",
          "name": "excluded_files",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.excluded_files",
          "returns": "number",
          "start_line": 243
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 243,
          "start_line": 243
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.excluded_files%230",
        "identity": "MsdmdCollectionV2.coverage.excluded_files#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.excluded_subtrees%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.excluded_subtrees",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 237,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.excluded_subtrees#0",
          "kind": "PropertySignature",
          "name": "excluded_subtrees",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.excluded_subtrees",
          "returns": "number",
          "start_line": 237
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 237,
          "start_line": 237
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.excluded_subtrees%230",
        "identity": "MsdmdCollectionV2.coverage.excluded_subtrees#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.information_availability%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.information_availability",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 248,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.information_availability#0",
          "kind": "PropertySignature",
          "name": "information_availability",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.information_availability",
          "returns": "\"not-evaluated-without-obligation-policy\" | \"policy-evaluated\"",
          "start_line": 248
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 248,
          "start_line": 248
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.information_availability%230",
        "identity": "MsdmdCollectionV2.coverage.information_availability#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.invalid_files%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.invalid_files",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 242,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.invalid_files#0",
          "kind": "PropertySignature",
          "name": "invalid_files",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.invalid_files",
          "returns": "number",
          "start_line": 242
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 242,
          "start_line": 242
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.invalid_files%230",
        "identity": "MsdmdCollectionV2.coverage.invalid_files#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.native_facts%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.native_facts",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 245,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.native_facts#0",
          "kind": "PropertySignature",
          "name": "native_facts",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.native_facts",
          "returns": "number",
          "start_line": 245
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 245,
          "start_line": 245
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.native_facts%230",
        "identity": "MsdmdCollectionV2.coverage.native_facts#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.partial_files%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.partial_files",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 240,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.partial_files#0",
          "kind": "PropertySignature",
          "name": "partial_files",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.partial_files",
          "returns": "number",
          "start_line": 240
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 240,
          "start_line": 240
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.partial_files%230",
        "identity": "MsdmdCollectionV2.coverage.partial_files#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.required_sources%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.required_sources",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 238,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.required_sources#0",
          "kind": "PropertySignature",
          "name": "required_sources",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.required_sources",
          "returns": "string[]",
          "start_line": 238
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 238,
          "start_line": 238
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.required_sources%230",
        "identity": "MsdmdCollectionV2.coverage.required_sources#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.supplemental_declarations%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.supplemental_declarations",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 246,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.supplemental_declarations#0",
          "kind": "PropertySignature",
          "name": "supplemental_declarations",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.supplemental_declarations",
          "returns": "number",
          "start_line": 246
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 246,
          "start_line": 246
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.supplemental_declarations%230",
        "identity": "MsdmdCollectionV2.coverage.supplemental_declarations#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.supported_files%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.supported_files",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 239,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.supported_files#0",
          "kind": "PropertySignature",
          "name": "supported_files",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.supported_files",
          "returns": "number",
          "start_line": 239
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 239,
          "start_line": 239
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.supported_files%230",
        "identity": "MsdmdCollectionV2.coverage.supported_files#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.unreadable_files%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.unreadable_files",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 244,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.unreadable_files#0",
          "kind": "PropertySignature",
          "name": "unreadable_files",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.unreadable_files",
          "returns": "number",
          "start_line": 244
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 244,
          "start_line": 244
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.unreadable_files%230",
        "identity": "MsdmdCollectionV2.coverage.unreadable_files#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.unsupported_files%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.unsupported_files",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 241,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.unsupported_files#0",
          "kind": "PropertySignature",
          "name": "unsupported_files",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.unsupported_files",
          "returns": "number",
          "start_line": 241
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 241,
          "start_line": 241
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.unsupported_files%230",
        "identity": "MsdmdCollectionV2.coverage.unsupported_files#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.verified_behavior%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.coverage.verified_behavior",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 249,
          "exported": false,
          "identity": "MsdmdCollectionV2.coverage.verified_behavior#0",
          "kind": "PropertySignature",
          "name": "verified_behavior",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.coverage.verified_behavior",
          "returns": "\"not-evaluated\"",
          "start_line": 249
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 249,
          "start_line": 249
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.coverage.verified_behavior%230",
        "identity": "MsdmdCollectionV2.coverage.verified_behavior#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.declarations%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.declarations",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 229,
          "exported": false,
          "identity": "MsdmdCollectionV2.declarations#0",
          "kind": "PropertySignature",
          "name": "declarations",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.declarations",
          "returns": "MsdmdDeclarationV2[]",
          "start_line": 229
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 229,
          "start_line": 229
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.declarations%230",
        "identity": "MsdmdCollectionV2.declarations#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.diagnostics%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.diagnostics",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 234,
          "exported": false,
          "identity": "MsdmdCollectionV2.diagnostics#0",
          "kind": "PropertySignature",
          "name": "diagnostics",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.diagnostics",
          "returns": "MsdmdDiagnostic[]",
          "start_line": 234
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 234,
          "start_line": 234
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.diagnostics%230",
        "identity": "MsdmdCollectionV2.diagnostics#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.discovery%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.discovery",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 228,
          "exported": false,
          "identity": "MsdmdCollectionV2.discovery#0",
          "kind": "PropertySignature",
          "name": "discovery",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.discovery",
          "returns": "MsdmdDiscoveryEntry[]",
          "start_line": 228
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 228,
          "start_line": 228
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.discovery%230",
        "identity": "MsdmdCollectionV2.discovery#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.edges%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.edges",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 232,
          "exported": false,
          "identity": "MsdmdCollectionV2.edges#0",
          "kind": "PropertySignature",
          "name": "edges",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.edges",
          "returns": "MsdmdEdgeV2[]",
          "start_line": 232
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 232,
          "start_line": 232
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.edges%230",
        "identity": "MsdmdCollectionV2.edges#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.facts%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.facts",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 230,
          "exported": false,
          "identity": "MsdmdCollectionV2.facts#0",
          "kind": "PropertySignature",
          "name": "facts",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.facts",
          "returns": "MsdmdNativeFact[]",
          "start_line": 230
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 230,
          "start_line": 230
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.facts%230",
        "identity": "MsdmdCollectionV2.facts#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.gaps%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.gaps",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 231,
          "exported": false,
          "identity": "MsdmdCollectionV2.gaps#0",
          "kind": "PropertySignature",
          "name": "gaps",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.gaps",
          "returns": "MsdmdGapV2[]",
          "start_line": 231
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 231,
          "start_line": 231
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.gaps%230",
        "identity": "MsdmdCollectionV2.gaps#0",
        "scope": "symbol"
      }
    }
  ],
  [
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.reader_manifests%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.reader_manifests",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 226,
          "exported": false,
          "identity": "MsdmdCollectionV2.reader_manifests#0",
          "kind": "PropertySignature",
          "name": "reader_manifests",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.reader_manifests",
          "returns": "MsdmdReaderManifest[]",
          "start_line": 226
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 226,
          "start_line": 226
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.reader_manifests%230",
        "identity": "MsdmdCollectionV2.reader_manifests#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.reader_runs%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.reader_runs",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 227,
          "exported": false,
          "identity": "MsdmdCollectionV2.reader_runs#0",
          "kind": "PropertySignature",
          "name": "reader_runs",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.reader_runs",
          "returns": "MsdmdReaderRun[]",
          "start_line": 227
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 227,
          "start_line": 227
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.reader_runs%230",
        "identity": "MsdmdCollectionV2.reader_runs#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.repo%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.repo",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 213,
          "exported": false,
          "identity": "MsdmdCollectionV2.repo#0",
          "kind": "PropertySignature",
          "name": "repo",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.repo",
          "returns": "string",
          "start_line": 213
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 213,
          "start_line": 213
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.repo%230",
        "identity": "MsdmdCollectionV2.repo#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.requirements%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.requirements",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 225,
          "exported": false,
          "identity": "MsdmdCollectionV2.requirements#0",
          "kind": "PropertySignature",
          "name": "requirements",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.requirements",
          "returns": "JsonValue[]",
          "start_line": 225
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 225,
          "start_line": 225
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.requirements%230",
        "identity": "MsdmdCollectionV2.requirements#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.schema%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.schema",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 210,
          "exported": false,
          "identity": "MsdmdCollectionV2.schema#0",
          "kind": "PropertySignature",
          "name": "schema",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.schema",
          "returns": "\"the-interdependency.msdmd-collection\"",
          "start_line": 210
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 210,
          "start_line": 210
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.schema%230",
        "identity": "MsdmdCollectionV2.schema#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.schema_version%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.schema_version",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 211,
          "exported": false,
          "identity": "MsdmdCollectionV2.schema_version#0",
          "kind": "PropertySignature",
          "name": "schema_version",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.schema_version",
          "returns": "\"2.0.0\"",
          "start_line": 211
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 211,
          "start_line": 211
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.schema_version%230",
        "identity": "MsdmdCollectionV2.schema_version#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 224,
          "exported": false,
          "identity": "MsdmdCollectionV2.source#0",
          "kind": "PropertySignature",
          "name": "source",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source",
          "returns": "{\n    repository: string;\n    revision: string;\n    git_head: string;\n    dirty_worktree: boolean | \"hmmm\";\n    snapshot_sha256: string;\n    snapshot_complete: boolean;\n    revision_kind?: \"content-snapshot\" | \"git-or-declared\";\n    exclusion_accounting?: \"configured-patterns\" | \"observed-paths\";\n    scope?: string;\n  }",
          "start_line": 214
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 224,
          "start_line": 214
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source%230",
        "identity": "MsdmdCollectionV2.source#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.dirty_worktree%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.dirty_worktree",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 218,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.dirty_worktree#0",
          "kind": "PropertySignature",
          "name": "dirty_worktree",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.dirty_worktree",
          "returns": "boolean | \"hmmm\"",
          "start_line": 218
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 218,
          "start_line": 218
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.dirty_worktree%230",
        "identity": "MsdmdCollectionV2.source.dirty_worktree#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.exclusion_accounting%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.exclusion_accounting",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 222,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.exclusion_accounting#0",
          "kind": "PropertySignature",
          "name": "exclusion_accounting",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.exclusion_accounting",
          "returns": "\"configured-patterns\" | \"observed-paths\"",
          "start_line": 222
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 222,
          "start_line": 222
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.exclusion_accounting%230",
        "identity": "MsdmdCollectionV2.source.exclusion_accounting#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.git_head%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.git_head",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 217,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.git_head#0",
          "kind": "PropertySignature",
          "name": "git_head",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.git_head",
          "returns": "string",
          "start_line": 217
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 217,
          "start_line": 217
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.git_head%230",
        "identity": "MsdmdCollectionV2.source.git_head#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.repository%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.repository",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 215,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.repository#0",
          "kind": "PropertySignature",
          "name": "repository",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.repository",
          "returns": "string",
          "start_line": 215
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 215,
          "start_line": 215
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.repository%230",
        "identity": "MsdmdCollectionV2.source.repository#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.revision%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.revision",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 216,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.revision#0",
          "kind": "PropertySignature",
          "name": "revision",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.revision",
          "returns": "string",
          "start_line": 216
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 216,
          "start_line": 216
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.revision%230",
        "identity": "MsdmdCollectionV2.source.revision#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.revision_kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.revision_kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 221,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.revision_kind#0",
          "kind": "PropertySignature",
          "name": "revision_kind",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.revision_kind",
          "returns": "\"content-snapshot\" | \"git-or-declared\"",
          "start_line": 221
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 221,
          "start_line": 221
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.revision_kind%230",
        "identity": "MsdmdCollectionV2.source.revision_kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.scope%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.scope",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 223,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.scope#0",
          "kind": "PropertySignature",
          "name": "scope",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.scope",
          "returns": "string",
          "start_line": 223
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 223,
          "start_line": 223
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.scope%230",
        "identity": "MsdmdCollectionV2.source.scope#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.snapshot_complete%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.snapshot_complete",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 220,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.snapshot_complete#0",
          "kind": "PropertySignature",
          "name": "snapshot_complete",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.snapshot_complete",
          "returns": "boolean",
          "start_line": 220
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 220,
          "start_line": 220
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.snapshot_complete%230",
        "identity": "MsdmdCollectionV2.source.snapshot_complete#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.snapshot_sha256%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdCollectionV2.source.snapshot_sha256",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 219,
          "exported": false,
          "identity": "MsdmdCollectionV2.source.snapshot_sha256#0",
          "kind": "PropertySignature",
          "name": "snapshot_sha256",
          "parameters": [],
          "qualified_name": "MsdmdCollectionV2.source.snapshot_sha256",
          "returns": "string",
          "start_line": 219
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 219,
          "start_line": 219
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdCollectionV2.source.snapshot_sha256%230",
        "identity": "MsdmdCollectionV2.source.snapshot_sha256#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdConflict",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 201,
          "exported": true,
          "identity": "MsdmdConflict#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdConflict",
          "parameters": [],
          "qualified_name": "MsdmdConflict",
          "returns": null,
          "start_line": 195
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 201,
          "start_line": 195
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict%230",
        "identity": "MsdmdConflict#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.identity%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdConflict.identity",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 198,
          "exported": false,
          "identity": "MsdmdConflict.identity#0",
          "kind": "PropertySignature",
          "name": "identity",
          "parameters": [],
          "qualified_name": "MsdmdConflict.identity",
          "returns": "string",
          "start_line": 198
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 198,
          "start_line": 198
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.identity%230",
        "identity": "MsdmdConflict.identity#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdConflict.kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 196,
          "exported": false,
          "identity": "MsdmdConflict.kind#0",
          "kind": "PropertySignature",
          "name": "kind",
          "parameters": [],
          "qualified_name": "MsdmdConflict.kind",
          "returns": "string",
          "start_line": 196
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 196,
          "start_line": 196
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.kind%230",
        "identity": "MsdmdConflict.kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.reason%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdConflict.reason",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 200,
          "exported": false,
          "identity": "MsdmdConflict.reason#0",
          "kind": "PropertySignature",
          "name": "reason",
          "parameters": [],
          "qualified_name": "MsdmdConflict.reason",
          "returns": "string",
          "start_line": 200
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 200,
          "start_line": 200
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.reason%230",
        "identity": "MsdmdConflict.reason#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.status%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdConflict.status",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 197,
          "exported": false,
          "identity": "MsdmdConflict.status#0",
          "kind": "PropertySignature",
          "name": "status",
          "parameters": [],
          "qualified_name": "MsdmdConflict.status",
          "returns": "\"unresolved\" | \"resolved\"",
          "start_line": 197
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 197,
          "start_line": 197
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.status%230",
        "identity": "MsdmdConflict.status#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.witnesses%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdConflict.witnesses",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 199,
          "exported": false,
          "identity": "MsdmdConflict.witnesses#0",
          "kind": "PropertySignature",
          "name": "witnesses",
          "parameters": [],
          "qualified_name": "MsdmdConflict.witnesses",
          "returns": "MsdmdSourceReference[]",
          "start_line": 199
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 199,
          "start_line": 199
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdConflict.witnesses%230",
        "identity": "MsdmdConflict.witnesses#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclaration%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdDeclaration",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 73,
          "exported": true,
          "identity": "MsdmdDeclaration#0",
          "kind": "TypeAliasDeclaration",
          "name": "MsdmdDeclaration",
          "parameters": [],
          "qualified_name": "MsdmdDeclaration",
          "returns": "MsdmdDeclarationV1",
          "start_line": 73
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 73,
          "start_line": 73
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclaration%230",
        "identity": "MsdmdDeclaration#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclaration%230/fact/documentation/4",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Explicit names retained for schema-1 source compatibility; never used for native facts.",
          "end_line": 72,
          "identity": "MsdmdDeclaration#0",
          "owner": "MsdmdDeclaration",
          "start_line": 72,
          "tags": [],
          "text": "/** Explicit names retained for schema-1 source compatibility; never used for native facts. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 72,
          "start_line": 72
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclaration%230",
        "identity": "MsdmdDeclaration#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdDeclarationV1",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": true,
          "identity": "MsdmdDeclarationV1#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdDeclarationV1",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV1",
          "returns": null,
          "start_line": 40
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 45,
          "start_line": 40
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1%230",
        "identity": "MsdmdDeclarationV1#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1%230/fact/documentation/2",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Schema-1 block declaration retained only for explicit legacy consumers.",
          "end_line": 39,
          "identity": "MsdmdDeclarationV1#0",
          "owner": "MsdmdDeclarationV1",
          "start_line": 39,
          "tags": [],
          "text": "/** Schema-1 block declaration retained only for explicit legacy consumers. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 39,
          "start_line": 39
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1%230",
        "identity": "MsdmdDeclarationV1#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1.block%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV1.block",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 42,
          "exported": false,
          "identity": "MsdmdDeclarationV1.block#0",
          "kind": "PropertySignature",
          "name": "block",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV1.block",
          "returns": "MsdmdBlockName",
          "start_line": 42
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 42,
          "start_line": 42
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1.block%230",
        "identity": "MsdmdDeclarationV1.block#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1.fields%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV1.fields",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 44,
          "exported": false,
          "identity": "MsdmdDeclarationV1.fields#0",
          "kind": "PropertySignature",
          "name": "fields",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV1.fields",
          "returns": "MsdmdFieldMap",
          "start_line": 44
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 44,
          "start_line": 44
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1.fields%230",
        "identity": "MsdmdDeclarationV1.fields#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1.file%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV1.file",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 41,
          "exported": false,
          "identity": "MsdmdDeclarationV1.file#0",
          "kind": "PropertySignature",
          "name": "file",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV1.file",
          "returns": "string",
          "start_line": 41
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 41,
          "start_line": 41
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1.file%230",
        "identity": "MsdmdDeclarationV1.file#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1.id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV1.id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 43,
          "exported": false,
          "identity": "MsdmdDeclarationV1.id#0",
          "kind": "PropertySignature",
          "name": "id",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV1.id",
          "returns": "string",
          "start_line": 43
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 43,
          "start_line": 43
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV1.id%230",
        "identity": "MsdmdDeclarationV1.id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdDeclarationV2",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 99,
          "exported": true,
          "identity": "MsdmdDeclarationV2#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdDeclarationV2",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2",
          "returns": null,
          "start_line": 90
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 99,
          "start_line": 90
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2%230",
        "identity": "MsdmdDeclarationV2#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.address%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV2.address",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 91,
          "exported": false,
          "identity": "MsdmdDeclarationV2.address#0",
          "kind": "PropertySignature",
          "name": "address",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2.address",
          "returns": "string",
          "start_line": 91
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 91,
          "start_line": 91
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.address%230",
        "identity": "MsdmdDeclarationV2.address#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.block%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV2.block",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 96,
          "exported": false,
          "identity": "MsdmdDeclarationV2.block#0",
          "kind": "PropertySignature",
          "name": "block",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2.block",
          "returns": "MsdmdBlockName",
          "start_line": 96
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 96,
          "start_line": 96
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.block%230",
        "identity": "MsdmdDeclarationV2.block#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.fields%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV2.fields",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 98,
          "exported": false,
          "identity": "MsdmdDeclarationV2.fields#0",
          "kind": "PropertySignature",
          "name": "fields",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2.fields",
          "returns": "MsdmdFieldMap",
          "start_line": 98
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 98,
          "start_line": 98
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.fields%230",
        "identity": "MsdmdDeclarationV2.fields#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.file%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV2.file",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 95,
          "exported": false,
          "identity": "MsdmdDeclarationV2.file#0",
          "kind": "PropertySignature",
          "name": "file",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2.file",
          "returns": "string",
          "start_line": 95
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 95,
          "start_line": 95
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.file%230",
        "identity": "MsdmdDeclarationV2.file#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV2.id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 97,
          "exported": false,
          "identity": "MsdmdDeclarationV2.id#0",
          "kind": "PropertySignature",
          "name": "id",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2.id",
          "returns": "string",
          "start_line": 97
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 97,
          "start_line": 97
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.id%230",
        "identity": "MsdmdDeclarationV2.id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.origin%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV2.origin",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 92,
          "exported": false,
          "identity": "MsdmdDeclarationV2.origin#0",
          "kind": "PropertySignature",
          "name": "origin",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2.origin",
          "returns": "\"msdmd-block\"",
          "start_line": 92
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 92,
          "start_line": 92
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.origin%230",
        "identity": "MsdmdDeclarationV2.origin#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.source%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV2.source",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 94,
          "exported": false,
          "identity": "MsdmdDeclarationV2.source#0",
          "kind": "PropertySignature",
          "name": "source",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2.source",
          "returns": "MsdmdSourceReference",
          "start_line": 94
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 94,
          "start_line": 94
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.source%230",
        "identity": "MsdmdDeclarationV2.source#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.standing%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDeclarationV2.standing",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 93,
          "exported": false,
          "identity": "MsdmdDeclarationV2.standing#0",
          "kind": "PropertySignature",
          "name": "standing",
          "parameters": [],
          "qualified_name": "MsdmdDeclarationV2.standing",
          "returns": "\"declared\"",
          "start_line": 93
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 93,
          "start_line": 93
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDeclarationV2.standing%230",
        "identity": "MsdmdDeclarationV2.standing#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdDiagnostic",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 193,
          "exported": true,
          "identity": "MsdmdDiagnostic#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdDiagnostic",
          "parameters": [],
          "qualified_name": "MsdmdDiagnostic",
          "returns": null,
          "start_line": 185
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 193,
          "start_line": 185
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic%230",
        "identity": "MsdmdDiagnostic#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.candidates%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiagnostic.candidates",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 192,
          "exported": false,
          "identity": "MsdmdDiagnostic.candidates#0",
          "kind": "PropertySignature",
          "name": "candidates",
          "parameters": [],
          "qualified_name": "MsdmdDiagnostic.candidates",
          "returns": "string[]",
          "start_line": 192
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 192,
          "start_line": 192
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.candidates%230",
        "identity": "MsdmdDiagnostic.candidates#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.code%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiagnostic.code",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 186,
          "exported": false,
          "identity": "MsdmdDiagnostic.code#0",
          "kind": "PropertySignature",
          "name": "code",
          "parameters": [],
          "qualified_name": "MsdmdDiagnostic.code",
          "returns": "string",
          "start_line": 186
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 186,
          "start_line": 186
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.code%230",
        "identity": "MsdmdDiagnostic.code#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.message%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiagnostic.message",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 189,
          "exported": false,
          "identity": "MsdmdDiagnostic.message#0",
          "kind": "PropertySignature",
          "name": "message",
          "parameters": [],
          "qualified_name": "MsdmdDiagnostic.message",
          "returns": "string",
          "start_line": 189
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 189,
          "start_line": 189
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.message%230",
        "identity": "MsdmdDiagnostic.message#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.reader_id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiagnostic.reader_id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 191,
          "exported": false,
          "identity": "MsdmdDiagnostic.reader_id#0",
          "kind": "PropertySignature",
          "name": "reader_id",
          "parameters": [],
          "qualified_name": "MsdmdDiagnostic.reader_id",
          "returns": "string | null",
          "start_line": 191
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 191,
          "start_line": 191
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.reader_id%230",
        "identity": "MsdmdDiagnostic.reader_id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.severity%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiagnostic.severity",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 187,
          "exported": false,
          "identity": "MsdmdDiagnostic.severity#0",
          "kind": "PropertySignature",
          "name": "severity",
          "parameters": [],
          "qualified_name": "MsdmdDiagnostic.severity",
          "returns": "\"error\" | \"warning\" | \"info\"",
          "start_line": 187
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 187,
          "start_line": 187
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.severity%230",
        "identity": "MsdmdDiagnostic.severity#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.source%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiagnostic.source",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 190,
          "exported": false,
          "identity": "MsdmdDiagnostic.source#0",
          "kind": "PropertySignature",
          "name": "source",
          "parameters": [],
          "qualified_name": "MsdmdDiagnostic.source",
          "returns": "JsonValue",
          "start_line": 190
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 190,
          "start_line": 190
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.source%230",
        "identity": "MsdmdDiagnostic.source#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.status%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiagnostic.status",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 188,
          "exported": false,
          "identity": "MsdmdDiagnostic.status#0",
          "kind": "PropertySignature",
          "name": "status",
          "parameters": [],
          "qualified_name": "MsdmdDiagnostic.status",
          "returns": "string",
          "start_line": 188
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 188,
          "start_line": 188
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiagnostic.status%230",
        "identity": "MsdmdDiagnostic.status#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry%230/fact/comment/lines%3A170-170/6",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "6",
        "value": {
          "attachment": "lexically-enclosing-symbol",
          "end_line": 170,
          "identity": "MsdmdDiscoveryEntry#0",
          "owner": "MsdmdDiscoveryEntry",
          "start_line": 170,
          "text": "/** Pinned gitlink commit for an excluded git submodule. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 170,
          "start_line": 170
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry%230",
        "identity": "MsdmdDiscoveryEntry#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 172,
          "exported": true,
          "identity": "MsdmdDiscoveryEntry#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdDiscoveryEntry",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry",
          "returns": null,
          "start_line": 162
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 172,
          "start_line": 162
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry%230",
        "identity": "MsdmdDiscoveryEntry#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.commit%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry.commit",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 171,
          "exported": false,
          "identity": "MsdmdDiscoveryEntry.commit#0",
          "kind": "PropertySignature",
          "name": "commit",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry.commit",
          "returns": "string",
          "start_line": 171
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 171,
          "start_line": 171
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.commit%230",
        "identity": "MsdmdDiscoveryEntry.commit#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.commit%230/fact/documentation/5",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Pinned gitlink commit for an excluded git submodule.",
          "end_line": 170,
          "identity": "MsdmdDiscoveryEntry.commit#0",
          "owner": "MsdmdDiscoveryEntry.commit",
          "start_line": 170,
          "tags": [],
          "text": "/** Pinned gitlink commit for an excluded git submodule. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 170,
          "start_line": 170
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.commit%230",
        "identity": "MsdmdDiscoveryEntry.commit#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.content_sha256%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry.content_sha256",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 166,
          "exported": false,
          "identity": "MsdmdDiscoveryEntry.content_sha256#0",
          "kind": "PropertySignature",
          "name": "content_sha256",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry.content_sha256",
          "returns": "string",
          "start_line": 166
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 166,
          "start_line": 166
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.content_sha256%230",
        "identity": "MsdmdDiscoveryEntry.content_sha256#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.entry_kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry.entry_kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 167,
          "exported": false,
          "identity": "MsdmdDiscoveryEntry.entry_kind#0",
          "kind": "PropertySignature",
          "name": "entry_kind",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry.entry_kind",
          "returns": "\"file\" | \"subtree\" | \"output\" | \"submodule\"",
          "start_line": 167
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 167,
          "start_line": 167
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.entry_kind%230",
        "identity": "MsdmdDiscoveryEntry.entry_kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.file%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry.file",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 163,
          "exported": false,
          "identity": "MsdmdDiscoveryEntry.file#0",
          "kind": "PropertySignature",
          "name": "file",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry.file",
          "returns": "string",
          "start_line": 163
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 163,
          "start_line": 163
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.file%230",
        "identity": "MsdmdDiscoveryEntry.file#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.reader_ids%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry.reader_ids",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 165,
          "exported": false,
          "identity": "MsdmdDiscoveryEntry.reader_ids#0",
          "kind": "PropertySignature",
          "name": "reader_ids",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry.reader_ids",
          "returns": "string[]",
          "start_line": 165
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 165,
          "start_line": 165
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.reader_ids%230",
        "identity": "MsdmdDiscoveryEntry.reader_ids#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.reason%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry.reason",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 169,
          "exported": false,
          "identity": "MsdmdDiscoveryEntry.reason#0",
          "kind": "PropertySignature",
          "name": "reason",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry.reason",
          "returns": "string",
          "start_line": 169
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 169,
          "start_line": 169
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.reason%230",
        "identity": "MsdmdDiscoveryEntry.reason#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.size%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry.size",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 168,
          "exported": false,
          "identity": "MsdmdDiscoveryEntry.size#0",
          "kind": "PropertySignature",
          "name": "size",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry.size",
          "returns": "number",
          "start_line": 168
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 168,
          "start_line": 168
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.size%230",
        "identity": "MsdmdDiscoveryEntry.size#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.status%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdDiscoveryEntry.status",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 164,
          "exported": false,
          "identity": "MsdmdDiscoveryEntry.status#0",
          "kind": "PropertySignature",
          "name": "status",
          "parameters": [],
          "qualified_name": "MsdmdDiscoveryEntry.status",
          "returns": "\"supported\" | \"partial\" | \"unsupported\" | \"invalid\" | \"excluded\" | \"unreadable\"",
          "start_line": 164
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 164,
          "start_line": 164
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdDiscoveryEntry.status%230",
        "identity": "MsdmdDiscoveryEntry.status#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdge%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdEdge",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 75,
          "exported": true,
          "identity": "MsdmdEdge#0",
          "kind": "TypeAliasDeclaration",
          "name": "MsdmdEdge",
          "parameters": [],
          "qualified_name": "MsdmdEdge",
          "returns": "MsdmdEdgeV1",
          "start_line": 75
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 75,
          "start_line": 75
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdge%230",
        "identity": "MsdmdEdge#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdEdgeV1",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 59,
          "exported": true,
          "identity": "MsdmdEdgeV1#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdEdgeV1",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV1",
          "returns": null,
          "start_line": 53
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 59,
          "start_line": 53
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1%230",
        "identity": "MsdmdEdgeV1#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.from%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV1.from",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 54,
          "exported": false,
          "identity": "MsdmdEdgeV1.from#0",
          "kind": "PropertySignature",
          "name": "from",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV1.from",
          "returns": "string",
          "start_line": 54
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 54,
          "start_line": 54
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.from%230",
        "identity": "MsdmdEdgeV1.from#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV1.kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 56,
          "exported": false,
          "identity": "MsdmdEdgeV1.kind#0",
          "kind": "PropertySignature",
          "name": "kind",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV1.kind",
          "returns": "string",
          "start_line": 56
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 56,
          "start_line": 56
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.kind%230",
        "identity": "MsdmdEdgeV1.kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.source_block%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV1.source_block",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 57,
          "exported": false,
          "identity": "MsdmdEdgeV1.source_block#0",
          "kind": "PropertySignature",
          "name": "source_block",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV1.source_block",
          "returns": "MsdmdBlockName",
          "start_line": 57
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 57,
          "start_line": 57
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.source_block%230",
        "identity": "MsdmdEdgeV1.source_block#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.source_id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV1.source_id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 58,
          "exported": false,
          "identity": "MsdmdEdgeV1.source_id#0",
          "kind": "PropertySignature",
          "name": "source_id",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV1.source_id",
          "returns": "string",
          "start_line": 58
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 58,
          "start_line": 58
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.source_id%230",
        "identity": "MsdmdEdgeV1.source_id#0",
        "scope": "symbol"
      }
    }
  ],
  [
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.to%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV1.to",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 55,
          "exported": false,
          "identity": "MsdmdEdgeV1.to#0",
          "kind": "PropertySignature",
          "name": "to",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV1.to",
          "returns": "string",
          "start_line": 55
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 55,
          "start_line": 55
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV1.to%230",
        "identity": "MsdmdEdgeV1.to#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdEdgeV2",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 183,
          "exported": true,
          "identity": "MsdmdEdgeV2#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdEdgeV2",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2",
          "returns": null,
          "start_line": 174
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 183,
          "start_line": 174
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2%230",
        "identity": "MsdmdEdgeV2#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.from%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV2.from",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 175,
          "exported": false,
          "identity": "MsdmdEdgeV2.from#0",
          "kind": "PropertySignature",
          "name": "from",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2.from",
          "returns": "string",
          "start_line": 175
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 175,
          "start_line": 175
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.from%230",
        "identity": "MsdmdEdgeV2.from#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV2.kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 177,
          "exported": false,
          "identity": "MsdmdEdgeV2.kind#0",
          "kind": "PropertySignature",
          "name": "kind",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2.kind",
          "returns": "string",
          "start_line": 177
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 177,
          "start_line": 177
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.kind%230",
        "identity": "MsdmdEdgeV2.kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.source_block%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV2.source_block",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 180,
          "exported": false,
          "identity": "MsdmdEdgeV2.source_block#0",
          "kind": "PropertySignature",
          "name": "source_block",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2.source_block",
          "returns": "MsdmdBlockName",
          "start_line": 180
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 180,
          "start_line": 180
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.source_block%230",
        "identity": "MsdmdEdgeV2.source_block#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.source_entry_id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV2.source_entry_id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 182,
          "exported": false,
          "identity": "MsdmdEdgeV2.source_entry_id#0",
          "kind": "PropertySignature",
          "name": "source_entry_id",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2.source_entry_id",
          "returns": "string",
          "start_line": 182
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 182,
          "start_line": 182
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.source_entry_id%230",
        "identity": "MsdmdEdgeV2.source_entry_id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.source_id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV2.source_id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 181,
          "exported": false,
          "identity": "MsdmdEdgeV2.source_id#0",
          "kind": "PropertySignature",
          "name": "source_id",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2.source_id",
          "returns": "string",
          "start_line": 181
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 181,
          "start_line": 181
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.source_id%230",
        "identity": "MsdmdEdgeV2.source_id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.standing%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV2.standing",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 178,
          "exported": false,
          "identity": "MsdmdEdgeV2.standing#0",
          "kind": "PropertySignature",
          "name": "standing",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2.standing",
          "returns": "\"declared\" | \"syntactically-observed\" | \"derived\" | \"reported-evidence\"",
          "start_line": 178
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 178,
          "start_line": 178
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.standing%230",
        "identity": "MsdmdEdgeV2.standing#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.target_resolution%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV2.target_resolution",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 179,
          "exported": false,
          "identity": "MsdmdEdgeV2.target_resolution#0",
          "kind": "PropertySignature",
          "name": "target_resolution",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2.target_resolution",
          "returns": "\"resolved-unique-entry-id\" | \"external-or-unresolved\" | \"ambiguous\"",
          "start_line": 179
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 179,
          "start_line": 179
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.target_resolution%230",
        "identity": "MsdmdEdgeV2.target_resolution#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.to%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdEdgeV2.to",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 176,
          "exported": false,
          "identity": "MsdmdEdgeV2.to#0",
          "kind": "PropertySignature",
          "name": "to",
          "parameters": [],
          "qualified_name": "MsdmdEdgeV2.to",
          "returns": "string",
          "start_line": 176
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 176,
          "start_line": 176
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdEdgeV2.to%230",
        "identity": "MsdmdEdgeV2.to#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdFieldMap%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdFieldMap",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 37,
          "exported": true,
          "identity": "MsdmdFieldMap#0",
          "kind": "TypeAliasDeclaration",
          "name": "MsdmdFieldMap",
          "parameters": [],
          "qualified_name": "MsdmdFieldMap",
          "returns": "Record<string, string>",
          "start_line": 37
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 37,
          "start_line": 37
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdFieldMap%230",
        "identity": "MsdmdFieldMap#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGap%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdGap",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 74,
          "exported": true,
          "identity": "MsdmdGap#0",
          "kind": "TypeAliasDeclaration",
          "name": "MsdmdGap",
          "parameters": [],
          "qualified_name": "MsdmdGap",
          "returns": "MsdmdGapV1",
          "start_line": 74
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 74,
          "start_line": 74
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGap%230",
        "identity": "MsdmdGap#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdGapV1",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 51,
          "exported": true,
          "identity": "MsdmdGapV1#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdGapV1",
          "parameters": [],
          "qualified_name": "MsdmdGapV1",
          "returns": null,
          "start_line": 47
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 51,
          "start_line": 47
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1%230",
        "identity": "MsdmdGapV1#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1.file%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdGapV1.file",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 48,
          "exported": false,
          "identity": "MsdmdGapV1.file#0",
          "kind": "PropertySignature",
          "name": "file",
          "parameters": [],
          "qualified_name": "MsdmdGapV1.file",
          "returns": "string",
          "start_line": 48
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 48,
          "start_line": 48
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1.file%230",
        "identity": "MsdmdGapV1.file#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1.missing%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdGapV1.missing",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 49,
          "exported": false,
          "identity": "MsdmdGapV1.missing#0",
          "kind": "PropertySignature",
          "name": "missing",
          "parameters": [],
          "qualified_name": "MsdmdGapV1.missing",
          "returns": "string[]",
          "start_line": 49
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 49,
          "start_line": 49
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1.missing%230",
        "identity": "MsdmdGapV1.missing#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1.reason%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdGapV1.reason",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 50,
          "exported": false,
          "identity": "MsdmdGapV1.reason#0",
          "kind": "PropertySignature",
          "name": "reason",
          "parameters": [],
          "qualified_name": "MsdmdGapV1.reason",
          "returns": "string",
          "start_line": 50
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 50,
          "start_line": 50
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV1.reason%230",
        "identity": "MsdmdGapV1.reason#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdGapV2",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 207,
          "exported": true,
          "identity": "MsdmdGapV2#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdGapV2",
          "parameters": [],
          "qualified_name": "MsdmdGapV2",
          "returns": null,
          "start_line": 203
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 207,
          "start_line": 203
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2%230",
        "identity": "MsdmdGapV2#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2.file%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdGapV2.file",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 204,
          "exported": false,
          "identity": "MsdmdGapV2.file#0",
          "kind": "PropertySignature",
          "name": "file",
          "parameters": [],
          "qualified_name": "MsdmdGapV2.file",
          "returns": "string",
          "start_line": 204
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 204,
          "start_line": 204
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2.file%230",
        "identity": "MsdmdGapV2.file#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2.kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdGapV2.kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 206,
          "exported": false,
          "identity": "MsdmdGapV2.kind#0",
          "kind": "PropertySignature",
          "name": "kind",
          "parameters": [],
          "qualified_name": "MsdmdGapV2.kind",
          "returns": "\"block-adoption\"",
          "start_line": 206
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 206,
          "start_line": 206
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2.kind%230",
        "identity": "MsdmdGapV2.kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2.missing%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdGapV2.missing",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 205,
          "exported": false,
          "identity": "MsdmdGapV2.missing#0",
          "kind": "PropertySignature",
          "name": "missing",
          "parameters": [],
          "qualified_name": "MsdmdGapV2.missing",
          "returns": "MsdmdBlockName[]",
          "start_line": 205
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 205,
          "start_line": 205
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdGapV2.missing%230",
        "identity": "MsdmdGapV2.missing#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdNativeFact",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 134,
          "exported": true,
          "identity": "MsdmdNativeFact#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdNativeFact",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact",
          "returns": null,
          "start_line": 101
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 134,
          "start_line": 101
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact%230",
        "identity": "MsdmdNativeFact#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.address%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.address",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 102,
          "exported": false,
          "identity": "MsdmdNativeFact.address#0",
          "kind": "PropertySignature",
          "name": "address",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.address",
          "returns": "string",
          "start_line": 102
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 102,
          "start_line": 102
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.address%230",
        "identity": "MsdmdNativeFact.address#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.convention%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.convention",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 115,
          "exported": false,
          "identity": "MsdmdNativeFact.convention#0",
          "kind": "PropertySignature",
          "name": "convention",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.convention",
          "returns": "{\n    namespace: string;\n    version: string;\n    dialect: string;\n  }",
          "start_line": 111
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 115,
          "start_line": 111
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.convention%230",
        "identity": "MsdmdNativeFact.convention#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.convention.dialect%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.convention.dialect",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 114,
          "exported": false,
          "identity": "MsdmdNativeFact.convention.dialect#0",
          "kind": "PropertySignature",
          "name": "dialect",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.convention.dialect",
          "returns": "string",
          "start_line": 114
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 114,
          "start_line": 114
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.convention.dialect%230",
        "identity": "MsdmdNativeFact.convention.dialect#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.convention.namespace%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.convention.namespace",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 112,
          "exported": false,
          "identity": "MsdmdNativeFact.convention.namespace#0",
          "kind": "PropertySignature",
          "name": "namespace",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.convention.namespace",
          "returns": "string",
          "start_line": 112
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 112,
          "start_line": 112
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.convention.namespace%230",
        "identity": "MsdmdNativeFact.convention.namespace#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.convention.version%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.convention.version",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 113,
          "exported": false,
          "identity": "MsdmdNativeFact.convention.version#0",
          "kind": "PropertySignature",
          "name": "version",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.convention.version",
          "returns": "string",
          "start_line": 113
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 113,
          "start_line": 113
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.convention.version%230",
        "identity": "MsdmdNativeFact.convention.version#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.extraction",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 127,
          "exported": false,
          "identity": "MsdmdNativeFact.extraction#0",
          "kind": "PropertySignature",
          "name": "extraction",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.extraction",
          "returns": "{\n    reader_id: string;\n    reader_version: string;\n    support: \"implemented-and-tested\" | \"partial\" | \"specified-only\" | \"unsupported\";\n    configuration_sha256: string;\n    implementation_sha256?: string;\n  }",
          "start_line": 121
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 127,
          "start_line": 121
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction%230",
        "identity": "MsdmdNativeFact.extraction#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.configuration_sha256%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.extraction.configuration_sha256",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 125,
          "exported": false,
          "identity": "MsdmdNativeFact.extraction.configuration_sha256#0",
          "kind": "PropertySignature",
          "name": "configuration_sha256",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.extraction.configuration_sha256",
          "returns": "string",
          "start_line": 125
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 125,
          "start_line": 125
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.configuration_sha256%230",
        "identity": "MsdmdNativeFact.extraction.configuration_sha256#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.implementation_sha256%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.extraction.implementation_sha256",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 126,
          "exported": false,
          "identity": "MsdmdNativeFact.extraction.implementation_sha256#0",
          "kind": "PropertySignature",
          "name": "implementation_sha256",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.extraction.implementation_sha256",
          "returns": "string",
          "start_line": 126
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 126,
          "start_line": 126
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.implementation_sha256%230",
        "identity": "MsdmdNativeFact.extraction.implementation_sha256#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.reader_id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.extraction.reader_id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 122,
          "exported": false,
          "identity": "MsdmdNativeFact.extraction.reader_id#0",
          "kind": "PropertySignature",
          "name": "reader_id",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.extraction.reader_id",
          "returns": "string",
          "start_line": 122
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 122,
          "start_line": 122
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.reader_id%230",
        "identity": "MsdmdNativeFact.extraction.reader_id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.reader_version%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.extraction.reader_version",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 123,
          "exported": false,
          "identity": "MsdmdNativeFact.extraction.reader_version#0",
          "kind": "PropertySignature",
          "name": "reader_version",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.extraction.reader_version",
          "returns": "string",
          "start_line": 123
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 123,
          "start_line": 123
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.reader_version%230",
        "identity": "MsdmdNativeFact.extraction.reader_version#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.support%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.extraction.support",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 124,
          "exported": false,
          "identity": "MsdmdNativeFact.extraction.support#0",
          "kind": "PropertySignature",
          "name": "support",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.extraction.support",
          "returns": "\"implemented-and-tested\" | \"partial\" | \"specified-only\" | \"unsupported\"",
          "start_line": 124
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 124,
          "start_line": 124
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.extraction.support%230",
        "identity": "MsdmdNativeFact.extraction.support#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 104,
          "exported": false,
          "identity": "MsdmdNativeFact.kind#0",
          "kind": "PropertySignature",
          "name": "kind",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.kind",
          "returns": "string",
          "start_line": 104
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 104,
          "start_line": 104
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.kind%230",
        "identity": "MsdmdNativeFact.kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.native%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.native",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 119,
          "exported": false,
          "identity": "MsdmdNativeFact.native#0",
          "kind": "PropertySignature",
          "name": "native",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.native",
          "returns": "{\n    id: string | null;\n    value: JsonValue;\n  }",
          "start_line": 116
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 119,
          "start_line": 116
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.native%230",
        "identity": "MsdmdNativeFact.native#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.native.id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.native.id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 117,
          "exported": false,
          "identity": "MsdmdNativeFact.native.id#0",
          "kind": "PropertySignature",
          "name": "id",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.native.id",
          "returns": "string | null",
          "start_line": 117
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 117,
          "start_line": 117
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.native.id%230",
        "identity": "MsdmdNativeFact.native.id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.native.value%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.native.value",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 118,
          "exported": false,
          "identity": "MsdmdNativeFact.native.value#0",
          "kind": "PropertySignature",
          "name": "value",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.native.value",
          "returns": "JsonValue",
          "start_line": 118
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 118,
          "start_line": 118
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.native.value%230",
        "identity": "MsdmdNativeFact.native.value#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.origin%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.origin",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 103,
          "exported": false,
          "identity": "MsdmdNativeFact.origin#0",
          "kind": "PropertySignature",
          "name": "origin",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.origin",
          "returns": "\"native\"",
          "start_line": 103
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 103,
          "start_line": 103
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.origin%230",
        "identity": "MsdmdNativeFact.origin#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.projection",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 133,
          "exported": false,
          "identity": "MsdmdNativeFact.projection#0",
          "kind": "PropertySignature",
          "name": "projection",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.projection",
          "returns": "{\n    mapping_version: string;\n    canonical_field?: string;\n    relation?: string;\n    loss: string;\n  }",
          "start_line": 128
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 133,
          "start_line": 128
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection%230",
        "identity": "MsdmdNativeFact.projection#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection.canonical_field%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.projection.canonical_field",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 130,
          "exported": false,
          "identity": "MsdmdNativeFact.projection.canonical_field#0",
          "kind": "PropertySignature",
          "name": "canonical_field",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.projection.canonical_field",
          "returns": "string",
          "start_line": 130
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 130,
          "start_line": 130
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection.canonical_field%230",
        "identity": "MsdmdNativeFact.projection.canonical_field#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection.loss%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.projection.loss",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 132,
          "exported": false,
          "identity": "MsdmdNativeFact.projection.loss#0",
          "kind": "PropertySignature",
          "name": "loss",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.projection.loss",
          "returns": "string",
          "start_line": 132
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 132,
          "start_line": 132
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection.loss%230",
        "identity": "MsdmdNativeFact.projection.loss#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection.mapping_version%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.projection.mapping_version",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 129,
          "exported": false,
          "identity": "MsdmdNativeFact.projection.mapping_version#0",
          "kind": "PropertySignature",
          "name": "mapping_version",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.projection.mapping_version",
          "returns": "string",
          "start_line": 129
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 129,
          "start_line": 129
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection.mapping_version%230",
        "identity": "MsdmdNativeFact.projection.mapping_version#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection.relation%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.projection.relation",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 131,
          "exported": false,
          "identity": "MsdmdNativeFact.projection.relation#0",
          "kind": "PropertySignature",
          "name": "relation",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.projection.relation",
          "returns": "string",
          "start_line": 131
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 131,
          "start_line": 131
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.projection.relation%230",
        "identity": "MsdmdNativeFact.projection.relation#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.source%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.source",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 105,
          "exported": false,
          "identity": "MsdmdNativeFact.source#0",
          "kind": "PropertySignature",
          "name": "source",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.source",
          "returns": "MsdmdSourceReference",
          "start_line": 105
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 105,
          "start_line": 105
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.source%230",
        "identity": "MsdmdNativeFact.source#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.standing%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.standing",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 120,
          "exported": false,
          "identity": "MsdmdNativeFact.standing#0",
          "kind": "PropertySignature",
          "name": "standing",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.standing",
          "returns": "\"declared\" | \"syntactically-observed\" | \"derived\" | \"reported-evidence\"",
          "start_line": 120
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 120,
          "start_line": 120
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.standing%230",
        "identity": "MsdmdNativeFact.standing#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.subject%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.subject",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 110,
          "exported": false,
          "identity": "MsdmdNativeFact.subject#0",
          "kind": "PropertySignature",
          "name": "subject",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.subject",
          "returns": "{\n    address: string;\n    scope: string;\n    identity: string;\n  }",
          "start_line": 106
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 110,
          "start_line": 106
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.subject%230",
        "identity": "MsdmdNativeFact.subject#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.subject.address%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.subject.address",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 107,
          "exported": false,
          "identity": "MsdmdNativeFact.subject.address#0",
          "kind": "PropertySignature",
          "name": "address",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.subject.address",
          "returns": "string",
          "start_line": 107
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 107,
          "start_line": 107
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.subject.address%230",
        "identity": "MsdmdNativeFact.subject.address#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.subject.identity%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.subject.identity",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 109,
          "exported": false,
          "identity": "MsdmdNativeFact.subject.identity#0",
          "kind": "PropertySignature",
          "name": "identity",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.subject.identity",
          "returns": "string",
          "start_line": 109
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 109,
          "start_line": 109
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.subject.identity%230",
        "identity": "MsdmdNativeFact.subject.identity#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.subject.scope%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdNativeFact.subject.scope",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 108,
          "exported": false,
          "identity": "MsdmdNativeFact.subject.scope#0",
          "kind": "PropertySignature",
          "name": "scope",
          "parameters": [],
          "qualified_name": "MsdmdNativeFact.subject.scope",
          "returns": "string",
          "start_line": 108
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 108,
          "start_line": 108
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdNativeFact.subject.scope%230",
        "identity": "MsdmdNativeFact.subject.scope#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdReaderManifest",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 151,
          "exported": true,
          "identity": "MsdmdReaderManifest#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdReaderManifest",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest",
          "returns": null,
          "start_line": 136
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 151,
          "start_line": 136
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest%230",
        "identity": "MsdmdReaderManifest#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.convention%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.convention",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 141,
          "exported": false,
          "identity": "MsdmdReaderManifest.convention#0",
          "kind": "PropertySignature",
          "name": "convention",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.convention",
          "returns": "string",
          "start_line": 141
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 141,
          "start_line": 141
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.convention%230",
        "identity": "MsdmdReaderManifest.convention#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.dependencies%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.dependencies",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 140,
          "exported": false,
          "identity": "MsdmdReaderManifest.dependencies#0",
          "kind": "PropertySignature",
          "name": "dependencies",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.dependencies",
          "returns": "string[]",
          "start_line": 140
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 140,
          "start_line": 140
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.dependencies%230",
        "identity": "MsdmdReaderManifest.dependencies#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.detection%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.detection",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 145,
          "exported": false,
          "identity": "MsdmdReaderManifest.detection#0",
          "kind": "PropertySignature",
          "name": "detection",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.detection",
          "returns": "string[]",
          "start_line": 145
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 145,
          "start_line": 145
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.detection%230",
        "identity": "MsdmdReaderManifest.detection#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.entry_point%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.entry_point",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 139,
          "exported": false,
          "identity": "MsdmdReaderManifest.entry_point#0",
          "kind": "PropertySignature",
          "name": "entry_point",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.entry_point",
          "returns": "string",
          "start_line": 139
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 139,
          "start_line": 139
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.entry_point%230",
        "identity": "MsdmdReaderManifest.entry_point#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.execution_policy%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.execution_policy",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 148,
          "exported": false,
          "identity": "MsdmdReaderManifest.execution_policy#0",
          "kind": "PropertySignature",
          "name": "execution_policy",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.execution_policy",
          "returns": "string",
          "start_line": 148
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 148,
          "start_line": 148
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.execution_policy%230",
        "identity": "MsdmdReaderManifest.execution_policy#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.feature_subset%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.feature_subset",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 144,
          "exported": false,
          "identity": "MsdmdReaderManifest.feature_subset#0",
          "kind": "PropertySignature",
          "name": "feature_subset",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.feature_subset",
          "returns": "string[]",
          "start_line": 144
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 144,
          "start_line": 144
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.feature_subset%230",
        "identity": "MsdmdReaderManifest.feature_subset#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.known_limitations%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.known_limitations",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 150,
          "exported": false,
          "identity": "MsdmdReaderManifest.known_limitations#0",
          "kind": "PropertySignature",
          "name": "known_limitations",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.known_limitations",
          "returns": "string[]",
          "start_line": 150
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 150,
          "start_line": 150
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.known_limitations%230",
        "identity": "MsdmdReaderManifest.known_limitations#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.reader_id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.reader_id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 137,
          "exported": false,
          "identity": "MsdmdReaderManifest.reader_id#0",
          "kind": "PropertySignature",
          "name": "reader_id",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.reader_id",
          "returns": "string",
          "start_line": 137
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 137,
          "start_line": 137
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.reader_id%230",
        "identity": "MsdmdReaderManifest.reader_id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.scope_attachment%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.scope_attachment",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 146,
          "exported": false,
          "identity": "MsdmdReaderManifest.scope_attachment#0",
          "kind": "PropertySignature",
          "name": "scope_attachment",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.scope_attachment",
          "returns": "string",
          "start_line": 146
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 146,
          "start_line": 146
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.scope_attachment%230",
        "identity": "MsdmdReaderManifest.scope_attachment#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.specification%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.specification",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 142,
          "exported": false,
          "identity": "MsdmdReaderManifest.specification#0",
          "kind": "PropertySignature",
          "name": "specification",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.specification",
          "returns": "string",
          "start_line": 142
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 142,
          "start_line": 142
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.specification%230",
        "identity": "MsdmdReaderManifest.specification#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.support%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.support",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 149,
          "exported": false,
          "identity": "MsdmdReaderManifest.support#0",
          "kind": "PropertySignature",
          "name": "support",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.support",
          "returns": "\"implemented-and-tested\" | \"partial\" | \"specified-only\" | \"unsupported\"",
          "start_line": 149
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 149,
          "start_line": 149
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.support%230",
        "identity": "MsdmdReaderManifest.support#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.supported_versions%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.supported_versions",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 143,
          "exported": false,
          "identity": "MsdmdReaderManifest.supported_versions#0",
          "kind": "PropertySignature",
          "name": "supported_versions",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.supported_versions",
          "returns": "string[]",
          "start_line": 143
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 143,
          "start_line": 143
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.supported_versions%230",
        "identity": "MsdmdReaderManifest.supported_versions#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.unknown_field_policy%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.unknown_field_policy",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 147,
          "exported": false,
          "identity": "MsdmdReaderManifest.unknown_field_policy#0",
          "kind": "PropertySignature",
          "name": "unknown_field_policy",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.unknown_field_policy",
          "returns": "string",
          "start_line": 147
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 147,
          "start_line": 147
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.unknown_field_policy%230",
        "identity": "MsdmdReaderManifest.unknown_field_policy#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.version%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderManifest.version",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 138,
          "exported": false,
          "identity": "MsdmdReaderManifest.version#0",
          "kind": "PropertySignature",
          "name": "version",
          "parameters": [],
          "qualified_name": "MsdmdReaderManifest.version",
          "returns": "string",
          "start_line": 138
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 138,
          "start_line": 138
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderManifest.version%230",
        "identity": "MsdmdReaderManifest.version#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdReaderRun",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 160,
          "exported": true,
          "identity": "MsdmdReaderRun#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdReaderRun",
          "parameters": [],
          "qualified_name": "MsdmdReaderRun",
          "returns": null,
          "start_line": 153
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 160,
          "start_line": 153
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun%230",
        "identity": "MsdmdReaderRun#0",
        "scope": "symbol"
      }
    }
  ],
  [
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.facts_emitted%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderRun.facts_emitted",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 159,
          "exported": false,
          "identity": "MsdmdReaderRun.facts_emitted#0",
          "kind": "PropertySignature",
          "name": "facts_emitted",
          "parameters": [],
          "qualified_name": "MsdmdReaderRun.facts_emitted",
          "returns": "number",
          "start_line": 159
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 159,
          "start_line": 159
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.facts_emitted%230",
        "identity": "MsdmdReaderRun.facts_emitted#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.files_matched%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderRun.files_matched",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 158,
          "exported": false,
          "identity": "MsdmdReaderRun.files_matched#0",
          "kind": "PropertySignature",
          "name": "files_matched",
          "parameters": [],
          "qualified_name": "MsdmdReaderRun.files_matched",
          "returns": "number",
          "start_line": 158
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 158,
          "start_line": 158
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.files_matched%230",
        "identity": "MsdmdReaderRun.files_matched#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.reader_id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderRun.reader_id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 154,
          "exported": false,
          "identity": "MsdmdReaderRun.reader_id#0",
          "kind": "PropertySignature",
          "name": "reader_id",
          "parameters": [],
          "qualified_name": "MsdmdReaderRun.reader_id",
          "returns": "string",
          "start_line": 154
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 154,
          "start_line": 154
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.reader_id%230",
        "identity": "MsdmdReaderRun.reader_id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.reader_version%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderRun.reader_version",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 155,
          "exported": false,
          "identity": "MsdmdReaderRun.reader_version#0",
          "kind": "PropertySignature",
          "name": "reader_version",
          "parameters": [],
          "qualified_name": "MsdmdReaderRun.reader_version",
          "returns": "string",
          "start_line": 155
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 155,
          "start_line": 155
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.reader_version%230",
        "identity": "MsdmdReaderRun.reader_version#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.status%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderRun.status",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 157,
          "exported": false,
          "identity": "MsdmdReaderRun.status#0",
          "kind": "PropertySignature",
          "name": "status",
          "parameters": [],
          "qualified_name": "MsdmdReaderRun.status",
          "returns": "\"applied\" | \"not-applicable\" | \"runtime-unavailable\"",
          "start_line": 157
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 157,
          "start_line": 157
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.status%230",
        "identity": "MsdmdReaderRun.status#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.support%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdReaderRun.support",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 156,
          "exported": false,
          "identity": "MsdmdReaderRun.support#0",
          "kind": "PropertySignature",
          "name": "support",
          "parameters": [],
          "qualified_name": "MsdmdReaderRun.support",
          "returns": "MsdmdReaderManifest[\"support\"]",
          "start_line": 156
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 156,
          "start_line": 156
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdReaderRun.support%230",
        "identity": "MsdmdReaderRun.support#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdSourceLocation",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 80,
          "exported": true,
          "identity": "MsdmdSourceLocation#0",
          "kind": "TypeAliasDeclaration",
          "name": "MsdmdSourceLocation",
          "parameters": [],
          "qualified_name": "MsdmdSourceLocation",
          "returns": "| { pointer: string }\n  | { start_line: number; end_line: number; span?: JsonValue; start_byte?: number; end_byte?: number }",
          "start_line": 78
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 80,
          "start_line": 78
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation%230",
        "identity": "MsdmdSourceLocation#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.end_byte%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceLocation.end_byte",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 80,
          "exported": false,
          "identity": "MsdmdSourceLocation.end_byte#0",
          "kind": "PropertySignature",
          "name": "end_byte",
          "parameters": [],
          "qualified_name": "MsdmdSourceLocation.end_byte",
          "returns": "number",
          "start_line": 80
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 80,
          "start_line": 80
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.end_byte%230",
        "identity": "MsdmdSourceLocation.end_byte#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.end_line%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceLocation.end_line",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 80,
          "exported": false,
          "identity": "MsdmdSourceLocation.end_line#0",
          "kind": "PropertySignature",
          "name": "end_line",
          "parameters": [],
          "qualified_name": "MsdmdSourceLocation.end_line",
          "returns": "number",
          "start_line": 80
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 80,
          "start_line": 80
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.end_line%230",
        "identity": "MsdmdSourceLocation.end_line#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.pointer%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceLocation.pointer",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 79,
          "exported": false,
          "identity": "MsdmdSourceLocation.pointer#0",
          "kind": "PropertySignature",
          "name": "pointer",
          "parameters": [],
          "qualified_name": "MsdmdSourceLocation.pointer",
          "returns": "string",
          "start_line": 79
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 79,
          "start_line": 79
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.pointer%230",
        "identity": "MsdmdSourceLocation.pointer#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.span%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceLocation.span",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 80,
          "exported": false,
          "identity": "MsdmdSourceLocation.span#0",
          "kind": "PropertySignature",
          "name": "span",
          "parameters": [],
          "qualified_name": "MsdmdSourceLocation.span",
          "returns": "JsonValue",
          "start_line": 80
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 80,
          "start_line": 80
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.span%230",
        "identity": "MsdmdSourceLocation.span#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.start_byte%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceLocation.start_byte",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 80,
          "exported": false,
          "identity": "MsdmdSourceLocation.start_byte#0",
          "kind": "PropertySignature",
          "name": "start_byte",
          "parameters": [],
          "qualified_name": "MsdmdSourceLocation.start_byte",
          "returns": "number",
          "start_line": 80
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 80,
          "start_line": 80
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.start_byte%230",
        "identity": "MsdmdSourceLocation.start_byte#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.start_line%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceLocation.start_line",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 80,
          "exported": false,
          "identity": "MsdmdSourceLocation.start_line#0",
          "kind": "PropertySignature",
          "name": "start_line",
          "parameters": [],
          "qualified_name": "MsdmdSourceLocation.start_line",
          "returns": "number",
          "start_line": 80
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 80,
          "start_line": 80
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceLocation.start_line%230",
        "identity": "MsdmdSourceLocation.start_line#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "MsdmdSourceReference",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 88,
          "exported": true,
          "identity": "MsdmdSourceReference#0",
          "kind": "InterfaceDeclaration",
          "name": "MsdmdSourceReference",
          "parameters": [],
          "qualified_name": "MsdmdSourceReference",
          "returns": null,
          "start_line": 82
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 88,
          "start_line": 82
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference%230",
        "identity": "MsdmdSourceReference#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.content_sha256%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceReference.content_sha256",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 86,
          "exported": false,
          "identity": "MsdmdSourceReference.content_sha256#0",
          "kind": "PropertySignature",
          "name": "content_sha256",
          "parameters": [],
          "qualified_name": "MsdmdSourceReference.content_sha256",
          "returns": "string",
          "start_line": 86
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 86,
          "start_line": 86
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.content_sha256%230",
        "identity": "MsdmdSourceReference.content_sha256#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.file%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceReference.file",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 85,
          "exported": false,
          "identity": "MsdmdSourceReference.file#0",
          "kind": "PropertySignature",
          "name": "file",
          "parameters": [],
          "qualified_name": "MsdmdSourceReference.file",
          "returns": "string",
          "start_line": 85
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 85,
          "start_line": 85
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.file%230",
        "identity": "MsdmdSourceReference.file#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.location%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceReference.location",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 87,
          "exported": false,
          "identity": "MsdmdSourceReference.location#0",
          "kind": "PropertySignature",
          "name": "location",
          "parameters": [],
          "qualified_name": "MsdmdSourceReference.location",
          "returns": "MsdmdSourceLocation",
          "start_line": 87
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 87,
          "start_line": 87
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.location%230",
        "identity": "MsdmdSourceReference.location#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.repository%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceReference.repository",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 83,
          "exported": false,
          "identity": "MsdmdSourceReference.repository#0",
          "kind": "PropertySignature",
          "name": "repository",
          "parameters": [],
          "qualified_name": "MsdmdSourceReference.repository",
          "returns": "string",
          "start_line": 83
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 83,
          "start_line": 83
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.repository%230",
        "identity": "MsdmdSourceReference.repository#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.revision%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "MsdmdSourceReference.revision",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 84,
          "exported": false,
          "identity": "MsdmdSourceReference.revision#0",
          "kind": "PropertySignature",
          "name": "revision",
          "parameters": [],
          "qualified_name": "MsdmdSourceReference.revision",
          "returns": "string",
          "start_line": 84
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 84,
          "start_line": 84
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/MsdmdSourceReference.revision%230",
        "identity": "MsdmdSourceReference.revision#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollection%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "defineMsdmdCollection",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 256,
          "exported": true,
          "identity": "defineMsdmdCollection#0",
          "kind": "FunctionDeclaration",
          "name": "defineMsdmdCollection",
          "parameters": [
            {
              "default": null,
              "name": "collection",
              "optional": false,
              "rest": false,
              "type": "MsdmdCollectionV1"
            }
          ],
          "qualified_name": "defineMsdmdCollection",
          "returns": "MsdmdCollectionV1",
          "start_line": 254
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 256,
          "start_line": 254
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollection%230",
        "identity": "defineMsdmdCollection#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollection%230/fact/documentation/6",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Explicit compatibility helper for block-only schema-1 collection points.",
          "end_line": 253,
          "identity": "defineMsdmdCollection#0",
          "owner": "defineMsdmdCollection",
          "start_line": 253,
          "tags": [],
          "text": "/** Explicit compatibility helper for block-only schema-1 collection points. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 253,
          "start_line": 253
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollection%230",
        "identity": "defineMsdmdCollection#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollectionV2%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "defineMsdmdCollectionV2",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 261,
          "exported": true,
          "identity": "defineMsdmdCollectionV2#0",
          "kind": "FunctionDeclaration",
          "name": "defineMsdmdCollectionV2",
          "parameters": [
            {
              "default": null,
              "name": "collection",
              "optional": false,
              "rest": false,
              "type": "MsdmdCollectionV2"
            }
          ],
          "qualified_name": "defineMsdmdCollectionV2",
          "returns": "MsdmdCollectionV2",
          "start_line": 259
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 261,
          "start_line": 259
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollectionV2%230",
        "identity": "defineMsdmdCollectionV2#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollectionV2%230/fact/documentation/7",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Native-capable schema-2 helper. Consumers must opt into this exact version.",
          "end_line": 258,
          "identity": "defineMsdmdCollectionV2#0",
          "owner": "defineMsdmdCollectionV2",
          "start_line": 258,
          "tags": [],
          "text": "/** Native-capable schema-2 helper. Consumers must opt into this exact version. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 258,
          "start_line": 258
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/defineMsdmdCollectionV2%230",
        "identity": "defineMsdmdCollectionV2#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/mergeMsdmdFactChunks%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "exported-declaration",
      "native": {
        "id": "mergeMsdmdFactChunks",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 265,
          "exported": true,
          "identity": "mergeMsdmdFactChunks#0",
          "kind": "FunctionDeclaration",
          "name": "mergeMsdmdFactChunks",
          "parameters": [
            {
              "default": null,
              "name": "chunks",
              "optional": false,
              "rest": true,
              "type": "MsdmdNativeFact[][]"
            }
          ],
          "qualified_name": "mergeMsdmdFactChunks",
          "returns": "MsdmdNativeFact[]",
          "start_line": 263
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 265,
          "start_line": 263
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/mergeMsdmdFactChunks%230",
        "identity": "mergeMsdmdFactChunks#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/mergeMsdmdFactChunks%230/fact/documentation/8",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Keep large generated literals type-checkable without any/unknown casts.",
          "end_line": 262,
          "identity": "mergeMsdmdFactChunks#0",
          "owner": "mergeMsdmdFactChunks",
          "start_line": 262,
          "tags": [],
          "text": "/** Keep large generated literals type-checkable without any/unknown casts. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "c43b015630ff4dddd478dba62041053cb0e2627c50da0e15a4fa88aec4e97943",
        "file": "docs/msdmd-collection.ts",
        "location": {
          "end_line": 262,
          "start_line": 262
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/msdmd-collection.ts#subject/symbol/mergeMsdmdFactChunks%230",
        "identity": "mergeMsdmdFactChunks#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/work-graph.json#subject/document/docs%2Fwork-graph.json/fact/structured-document/lines%3A%3F-%3F",
      "convention": {
        "dialect": "json",
        "namespace": "json.document",
        "version": "RFC 8259"
      },
      "extraction": {
        "configuration_sha256": "894d1c62fa05bbff60211e5b2d50e7557433c32ad26c40b55e701ddd904cdcaa",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "json-stdlib",
        "reader_version": "1.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "structured-document",
      "native": {
        "id": null,
        "value": {
          "boundaries": {
            "private_fieldbook_in_public_repository": false,
            "runtime_dependency_on_github": false,
            "runtime_dependency_on_site": false,
            "semantic_or_proof_status_transfer": false
          },
          "hmmm": [
            "This graph establishes provenance and connected execution, not completed language understanding."
          ],
          "integration": "Release the reviewed repository change before publishing its files to the Site. Pin the released commit and file digests in Site source-origin.json.",
          "site_authority": "Publication of a byte-matched copy plus a separately preserved thread fieldbook. No additional semantic authority.",
          "site_base_commit": "6e19bbbd2ee59a545a4afe974a2a92c532085c09",
          "site_project": "appgprj_6b2b6ceaa05c8191bf2af4a437f18858",
          "source_authority": "Owns the five-circle model, declared operations, local inventories, and standalone interface.",
          "source_base_commit": "67eeb9de2291817f5adf0d224f49ae06f2b7edff",
          "source_repository": "The-Interdependency/hyperspace-construct",
          "validation": "Compare the deployed model, interface, style, manifest and license bytes with the released source. Exercise the same model through the public UI."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "a4ae197cf8106bb14d0780fcef7faf82b509d4a44ca713aff4b028e5f4880d4f",
        "file": "docs/work-graph.json",
        "location": {
          "pointer": ""
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/docs/work-graph.json#subject/document/docs%2Fwork-graph.json",
        "identity": "docs/work-graph.json",
        "scope": "document"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A1-8/0",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "0",
        "value": {
          "attachment": "module-trivia",
          "end_line": 8,
          "identity": null,
          "owner": null,
          "start_line": 1,
          "text": "/*\n * Hyperspace Construct: retained first-five-circle geometry.\n * The circle allocation and reversible closure are the accepted specification.\n * Bearing order, layer spacing, fold factor and secondary ASCII inventories are\n * display choices. This module performs no semantic inference or dictionary lookup.\n * Source and examples live in Git. Working frames are owned by the caller and\n * can be exported; this module neither stores data nor uses the network.\n */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 8,
          "start_line": 1
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A10-10/2",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "2",
        "value": {
          "attachment": "module-trivia",
          "end_line": 10,
          "identity": null,
          "owner": null,
          "start_line": 10,
          "text": "// id: retained_closure"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 10,
          "start_line": 10
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A109-109/12",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "12",
        "value": {
          "attachment": "module-trivia",
          "end_line": 109,
          "identity": null,
          "owner": null,
          "start_line": 109,
          "text": "/** Attach a new independent frame to one retained parent-circle interior. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 109,
          "start_line": 109
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A11-11/3",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "3",
        "value": {
          "attachment": "module-trivia",
          "end_line": 11,
          "identity": null,
          "owner": null,
          "start_line": 11,
          "text": "//   summary: Closing changes the local geometric scale only; point identities, interiors and child attachments survive reopening."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 11,
          "start_line": 11
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A12-12/4",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "4",
        "value": {
          "attachment": "module-trivia",
          "end_line": 12,
          "identity": null,
          "owner": null,
          "start_line": 12,
          "text": "// id: nested_frames"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 12,
          "start_line": 12
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A13-13/5",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "5",
        "value": {
          "attachment": "module-trivia",
          "end_line": 13,
          "identity": null,
          "owner": null,
          "start_line": 13,
          "text": "//   summary: Every nested frame has exactly one parent circle; imports reject missing attachments and cycles."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 13,
          "start_line": 13
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A14-14/6",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "6",
        "value": {
          "attachment": "module-trivia",
          "end_line": 14,
          "identity": null,
          "owner": null,
          "start_line": 14,
          "text": "// id: source_distinctions"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 14,
          "start_line": 14
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A15-15/7",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "7",
        "value": {
          "attachment": "module-trivia",
          "end_line": 15,
          "identity": null,
          "owner": null,
          "start_line": 15,
          "text": "//   summary: Original code points, order and case are retained; characters outside the carrier remain explicitly unplaced."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 15,
          "start_line": 15
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A16-16/8",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "8",
        "value": {
          "attachment": "module-trivia",
          "end_line": 16,
          "identity": null,
          "owner": null,
          "start_line": 16,
          "text": "// id: atomic_mutation"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 16,
          "start_line": 16
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A17-17/9",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "9",
        "value": {
          "attachment": "module-trivia",
          "end_line": 17,
          "identity": null,
          "owner": null,
          "start_line": 17,
          "text": "//   summary: Invalid text, context, definition or nested-frame input leaves the previous workspace unchanged."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 17,
          "start_line": 17
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A173-173/13",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "13",
        "value": {
          "attachment": "module-trivia",
          "end_line": 173,
          "identity": null,
          "owner": null,
          "start_line": 173,
          "text": "/** Code-point positions are distinct from UTF-16 offsets; both are retained. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 173,
          "start_line": 173
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A176-176/14",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "14",
        "value": {
          "attachment": "module-trivia",
          "end_line": 176,
          "identity": null,
          "owner": null,
          "start_line": 176,
          "text": "/** Moving/zooming the window never changes its source string. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 176,
          "start_line": 176
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A18-18/10",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "10",
        "value": {
          "attachment": "module-trivia",
          "end_line": 18,
          "identity": null,
          "owner": null,
          "start_line": 18,
          "text": "// === END CONTRACTS ==="
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 18,
          "start_line": 18
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A187-191/15",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "15",
        "value": {
          "attachment": "module-trivia",
          "end_line": 191,
          "identity": null,
          "owner": null,
          "start_line": 187,
          "text": "/**\n   * Local points remain fixed when closed. Consumers apply foldScale to the\n   * complete local group, including child attachment points and interiors.\n   * This affine fold is exactly reversible and is a display construction.\n   */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 191,
          "start_line": 187
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A229-229/19",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "19",
        "value": {
          "attachment": "module-trivia",
          "end_line": 229,
          "identity": null,
          "owner": null,
          "start_line": 229,
          "text": "/** Validate a bounded JSON data tree without loading any executable content. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 229,
          "start_line": 229
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A80-80/11",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "11",
        "value": {
          "attachment": "module-trivia",
          "end_line": 80,
          "identity": null,
          "owner": null,
          "start_line": 80,
          "text": "/** Create an independent root with the exact supplied text. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 80,
          "start_line": 80
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js/fact/comment/lines%3A9-9/1",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "1",
        "value": {
          "attachment": "module-trivia",
          "end_line": 9,
          "identity": null,
          "owner": null,
          "start_line": 9,
          "text": "// === CONTRACTS ==="
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 9,
          "start_line": 9
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/module/src%2Fmodel.js",
        "identity": "src/model.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/CIRCLES%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "CIRCLES",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 32,
          "exported": false,
          "identity": "CIRCLES#0",
          "kind": "VariableDeclaration",
          "name": "CIRCLES",
          "parameters": [],
          "qualified_name": "CIRCLES",
          "returns": null,
          "start_line": 26
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 32,
          "start_line": 26
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/CIRCLES%230",
        "identity": "CIRCLES#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/FOLD_SCALE%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "FOLD_SCALE",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 41,
          "exported": false,
          "identity": "FOLD_SCALE#0",
          "kind": "VariableDeclaration",
          "name": "FOLD_SCALE",
          "parameters": [],
          "qualified_name": "FOLD_SCALE",
          "returns": null,
          "start_line": 41
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 41,
          "start_line": 41
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/FOLD_SCALE%230",
        "identity": "FOLD_SCALE#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/IDS%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "IDS",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 33,
          "exported": false,
          "identity": "IDS#0",
          "kind": "VariableDeclaration",
          "name": "IDS",
          "parameters": [],
          "qualified_name": "IDS",
          "returns": null,
          "start_line": 33
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 33,
          "start_line": 33
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/IDS%230",
        "identity": "IDS#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/LIMITS%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "LIMITS",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 40,
          "exported": false,
          "identity": "LIMITS#0",
          "kind": "VariableDeclaration",
          "name": "LIMITS",
          "parameters": [],
          "qualified_name": "LIMITS",
          "returns": null,
          "start_line": 40
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 40,
          "start_line": 40
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/LIMITS%230",
        "identity": "LIMITS#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/addDefinition%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "addDefinition",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 142,
          "exported": false,
          "identity": "addDefinition#0",
          "kind": "FunctionDeclaration",
          "name": "addDefinition",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "term",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "addDefinition",
          "returns": null,
          "start_line": 132
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 142,
          "start_line": 132
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/addDefinition%230",
        "identity": "addDefinition#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/addDefinition.counter%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "addDefinition.counter",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 137,
          "exported": false,
          "identity": "addDefinition.counter#0",
          "kind": "VariableDeclaration",
          "name": "counter",
          "parameters": [],
          "qualified_name": "addDefinition.counter",
          "returns": null,
          "start_line": 137
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 137,
          "start_line": 137
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/addDefinition.counter%230",
        "identity": "addDefinition.counter#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/addDefinition.definitionId%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "addDefinition.definitionId",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 137,
          "exported": false,
          "identity": "addDefinition.definitionId#0",
          "kind": "VariableDeclaration",
          "name": "definitionId",
          "parameters": [],
          "qualified_name": "addDefinition.definitionId",
          "returns": null,
          "start_line": 137
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 137,
          "start_line": 137
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/addDefinition.definitionId%230",
        "identity": "addDefinition.definitionId#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/addDefinition.frame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "addDefinition.frame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 133,
          "exported": false,
          "identity": "addDefinition.frame#0",
          "kind": "VariableDeclaration",
          "name": "frame",
          "parameters": [],
          "qualified_name": "addDefinition.frame",
          "returns": null,
          "start_line": 133
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 133,
          "start_line": 133
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/addDefinition.frame%230",
        "identity": "addDefinition.frame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/angleAt%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "angleAt",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 153,
          "exported": false,
          "identity": "angleAt#0",
          "kind": "VariableDeclaration",
          "name": "angleAt",
          "parameters": [],
          "qualified_name": "angleAt",
          "returns": null,
          "start_line": 153
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 153,
          "start_line": 153
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/angleAt%230",
        "identity": "angleAt#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/api%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "api",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 21,
          "exported": false,
          "identity": "api#0",
          "kind": "VariableDeclaration",
          "name": "api",
          "parameters": [],
          "qualified_name": "api",
          "returns": null,
          "start_line": 21
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 21,
          "start_line": 21
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/api%230",
        "identity": "api#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/ascii%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "ascii",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 34,
          "exported": false,
          "identity": "ascii#0",
          "kind": "VariableDeclaration",
          "name": "ascii",
          "parameters": [],
          "qualified_name": "ascii",
          "returns": null,
          "start_line": 34
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 34,
          "start_line": 34
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/ascii%230",
        "identity": "ascii#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/circleId%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "circleId",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 65,
          "exported": false,
          "identity": "circleId#0",
          "kind": "FunctionDeclaration",
          "name": "circleId",
          "parameters": [
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "circleId",
          "returns": null,
          "start_line": 62
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 65,
          "start_line": 62
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/circleId%230",
        "identity": "circleId#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "contextWindow",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 183,
          "exported": false,
          "identity": "contextWindow#0",
          "kind": "FunctionDeclaration",
          "name": "contextWindow",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "contextWindow",
          "returns": null,
          "start_line": 177
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 183,
          "start_line": 177
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow%230",
        "identity": "contextWindow#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow%230/fact/documentation/3",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Moving/zooming the window never changes its source string.",
          "end_line": 176,
          "identity": "contextWindow#0",
          "owner": "contextWindow",
          "start_line": 176,
          "tags": [],
          "text": "/** Moving/zooming the window never changes its source string. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 176,
          "start_line": 176
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow%230",
        "identity": "contextWindow#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.end%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "contextWindow.end",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 181,
          "exported": false,
          "identity": "contextWindow.end#0",
          "kind": "VariableDeclaration",
          "name": "end",
          "parameters": [],
          "qualified_name": "contextWindow.end",
          "returns": null,
          "start_line": 181
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 181,
          "start_line": 181
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.end%230",
        "identity": "contextWindow.end#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.frame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "contextWindow.frame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 178,
          "exported": false,
          "identity": "contextWindow.frame#0",
          "kind": "VariableDeclaration",
          "name": "frame",
          "parameters": [],
          "qualified_name": "contextWindow.frame",
          "returns": null,
          "start_line": 178
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 178,
          "start_line": 178
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.frame%230",
        "identity": "contextWindow.frame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.glyphs%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "contextWindow.glyphs",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 178,
          "exported": false,
          "identity": "contextWindow.glyphs#0",
          "kind": "VariableDeclaration",
          "name": "glyphs",
          "parameters": [],
          "qualified_name": "contextWindow.glyphs",
          "returns": null,
          "start_line": 178
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 178,
          "start_line": 178
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.glyphs%230",
        "identity": "contextWindow.glyphs#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.start%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "contextWindow.start",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 180,
          "exported": false,
          "identity": "contextWindow.start#0",
          "kind": "VariableDeclaration",
          "name": "start",
          "parameters": [],
          "qualified_name": "contextWindow.start",
          "returns": null,
          "start_line": 180
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 180,
          "start_line": 180
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.start%230",
        "identity": "contextWindow.start#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.total%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "contextWindow.total",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 178,
          "exported": false,
          "identity": "contextWindow.total#0",
          "kind": "VariableDeclaration",
          "name": "total",
          "parameters": [],
          "qualified_name": "contextWindow.total",
          "returns": null,
          "start_line": 178
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 178,
          "start_line": 178
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.total%230",
        "identity": "contextWindow.total#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.width%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "contextWindow.width",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 179,
          "exported": false,
          "identity": "contextWindow.width#0",
          "kind": "VariableDeclaration",
          "name": "width",
          "parameters": [],
          "qualified_name": "contextWindow.width",
          "returns": null,
          "start_line": 179
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 179,
          "start_line": 179
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/contextWindow.width%230",
        "identity": "contextWindow.width#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/cpLength%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "cpLength",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 44,
          "exported": false,
          "identity": "cpLength#0",
          "kind": "VariableDeclaration",
          "name": "cpLength",
          "parameters": [],
          "qualified_name": "cpLength",
          "returns": null,
          "start_line": 44
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 44,
          "start_line": 44
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/cpLength%230",
        "identity": "cpLength#0",
        "scope": "symbol"
      }
    }
  ],
  [
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/create%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "create",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 86,
          "exported": false,
          "identity": "create#0",
          "kind": "FunctionDeclaration",
          "name": "create",
          "parameters": [
            {
              "default": "'words retain their parts.'",
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "create",
          "returns": null,
          "start_line": 81
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 86,
          "start_line": 81
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/create%230",
        "identity": "create#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/create%230/fact/documentation/0",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Create an independent root with the exact supplied text.",
          "end_line": 80,
          "identity": "create#0",
          "owner": "create",
          "start_line": 80,
          "tags": [],
          "text": "/** Create an independent root with the exact supplied text. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 80,
          "start_line": 80
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/create%230",
        "identity": "create#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/create.frames%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "create.frames",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 83,
          "exported": false,
          "identity": "create.frames#0",
          "kind": "VariableDeclaration",
          "name": "frames",
          "parameters": [],
          "qualified_name": "create.frames",
          "returns": null,
          "start_line": 83
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 83,
          "start_line": 83
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/create.frames%230",
        "identity": "create.frames#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/exportWorkspace%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "exportWorkspace",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 298,
          "exported": false,
          "identity": "exportWorkspace#0",
          "kind": "FunctionDeclaration",
          "name": "exportWorkspace",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "exportWorkspace",
          "returns": null,
          "start_line": 295
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 298,
          "start_line": 295
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/exportWorkspace%230",
        "identity": "exportWorkspace#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/fail%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "fail",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 43,
          "exported": false,
          "identity": "fail#0",
          "kind": "VariableDeclaration",
          "name": "fail",
          "parameters": [],
          "qualified_name": "fail",
          "returns": null,
          "start_line": 43
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 43,
          "start_line": 43
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/fail%230",
        "identity": "fail#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/finite%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "finite",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 61,
          "exported": false,
          "identity": "finite#0",
          "kind": "FunctionDeclaration",
          "name": "finite",
          "parameters": [
            {
              "default": null,
              "name": "value",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "low",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "high",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "where",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "finite",
          "returns": null,
          "start_line": 58
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 61,
          "start_line": 58
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/finite%230",
        "identity": "finite#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/frameId%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "frameId",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 69,
          "exported": false,
          "identity": "frameId#0",
          "kind": "FunctionDeclaration",
          "name": "frameId",
          "parameters": [
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "frameId",
          "returns": null,
          "start_line": 66
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 69,
          "start_line": 66
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/frameId%230",
        "identity": "frameId#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/freshFrame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "freshFrame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 78,
          "exported": false,
          "identity": "freshFrame#0",
          "kind": "FunctionDeclaration",
          "name": "freshFrame",
          "parameters": [
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "label",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "parent",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "freshFrame",
          "returns": null,
          "start_line": 74
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 78,
          "start_line": 74
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/freshFrame%230",
        "identity": "freshFrame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/freshFrame.circles%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "freshFrame.circles",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 75,
          "exported": false,
          "identity": "freshFrame.circles#0",
          "kind": "VariableDeclaration",
          "name": "circles",
          "parameters": [],
          "qualified_name": "freshFrame.circles",
          "returns": null,
          "start_line": 75
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 75,
          "start_line": 75
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/freshFrame.circles%230",
        "identity": "freshFrame.circles#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230/fact/comment/lines%3A199-199/16",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "16",
        "value": {
          "attachment": "lexically-enclosing-symbol",
          "end_line": 199,
          "identity": "geometry#0",
          "owner": "geometry",
          "start_line": 199,
          "text": "// Axial order distinguishes repeated occurrences sharing an x/y bearing."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 199,
          "start_line": 199
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230",
        "identity": "geometry#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230/fact/comment/lines%3A210-210/17",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "17",
        "value": {
          "attachment": "lexically-enclosing-symbol",
          "end_line": 210,
          "identity": "geometry#0",
          "owner": "geometry",
          "start_line": 210,
          "text": "// Each definition retains its own ordered character geometry. It can be"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 210,
          "start_line": 210
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230",
        "identity": "geometry#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230/fact/comment/lines%3A211-211/18",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "18",
        "value": {
          "attachment": "lexically-enclosing-symbol",
          "end_line": 211,
          "identity": "geometry#0",
          "owner": "geometry",
          "start_line": 211,
          "text": "// opened as a nested frame by the caller; no definition is invented here."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 211,
          "start_line": 211
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230",
        "identity": "geometry#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 227,
          "exported": false,
          "identity": "geometry#0",
          "kind": "FunctionDeclaration",
          "name": "geometry",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "which",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "geometry",
          "returns": null,
          "start_line": 192
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 227,
          "start_line": 192
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230",
        "identity": "geometry#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230/fact/documentation/4",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Local points remain fixed when closed. Consumers apply foldScale to the\ncomplete local group, including child attachment points and interiors.\nThis affine fold is exactly reversible and is a display construction.",
          "end_line": 191,
          "identity": "geometry#0",
          "owner": "geometry",
          "start_line": 187,
          "tags": [],
          "text": "/**\n   * Local points remain fixed when closed. Consumers apply foldScale to the\n   * complete local group, including child attachment points and interiors.\n   * This affine fold is exactly reversible and is a display construction.\n   */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 191,
          "start_line": 187
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry%230",
        "identity": "geometry#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.attachments%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.attachments",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 218,
          "exported": false,
          "identity": "geometry.attachments#0",
          "kind": "VariableDeclaration",
          "name": "attachments",
          "parameters": [],
          "qualified_name": "geometry.attachments",
          "returns": null,
          "start_line": 218
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 218,
          "start_line": 218
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.attachments%230",
        "identity": "geometry.attachments#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.carriers%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.carriers",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 194,
          "exported": false,
          "identity": "geometry.carriers#0",
          "kind": "VariableDeclaration",
          "name": "carriers",
          "parameters": [],
          "qualified_name": "geometry.carriers",
          "returns": null,
          "start_line": 194
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 194,
          "start_line": 194
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.carriers%230",
        "identity": "geometry.carriers#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.content%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.content",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 194,
          "exported": false,
          "identity": "geometry.content#0",
          "kind": "VariableDeclaration",
          "name": "content",
          "parameters": [],
          "qualified_name": "geometry.content",
          "returns": null,
          "start_line": 194
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 194,
          "start_line": 194
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.content%230",
        "identity": "geometry.content#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.interiors%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.interiors",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 194,
          "exported": false,
          "identity": "geometry.interiors#0",
          "kind": "VariableDeclaration",
          "name": "interiors",
          "parameters": [],
          "qualified_name": "geometry.interiors",
          "returns": null,
          "start_line": 194
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 194,
          "start_line": 194
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.interiors%230",
        "identity": "geometry.interiors#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.links%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.links",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 194,
          "exported": false,
          "identity": "geometry.links#0",
          "kind": "VariableDeclaration",
          "name": "links",
          "parameters": [],
          "qualified_name": "geometry.links",
          "returns": null,
          "start_line": 194
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 194,
          "start_line": 194
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.links%230",
        "identity": "geometry.links#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.local%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.local",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 214,
          "exported": false,
          "identity": "geometry.local#0",
          "kind": "VariableDeclaration",
          "name": "local",
          "parameters": [],
          "qualified_name": "geometry.local",
          "returns": null,
          "start_line": 214
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 214,
          "start_line": 214
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.local%230",
        "identity": "geometry.local#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.position%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.position",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 208,
          "exported": false,
          "identity": "geometry.position#0",
          "kind": "VariableDeclaration",
          "name": "position",
          "parameters": [],
          "qualified_name": "geometry.position",
          "returns": null,
          "start_line": 208
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 208,
          "start_line": 208
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.position%230",
        "identity": "geometry.position#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.source%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.source",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 194,
          "exported": false,
          "identity": "geometry.source#0",
          "kind": "VariableDeclaration",
          "name": "source",
          "parameters": [],
          "qualified_name": "geometry.source",
          "returns": null,
          "start_line": 194
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 194,
          "start_line": 194
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.source%230",
        "identity": "geometry.source#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.termPoints%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.termPoints",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 212,
          "exported": false,
          "identity": "geometry.termPoints#0",
          "kind": "VariableDeclaration",
          "name": "termPoints",
          "parameters": [],
          "qualified_name": "geometry.termPoints",
          "returns": null,
          "start_line": 212
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 212,
          "start_line": 212
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.termPoints%230",
        "identity": "geometry.termPoints#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.textPoints%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.textPoints",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 213,
          "exported": false,
          "identity": "geometry.textPoints#0",
          "kind": "VariableDeclaration",
          "name": "textPoints",
          "parameters": [],
          "qualified_name": "geometry.textPoints",
          "returns": null,
          "start_line": 213
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 213,
          "start_line": 213
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.textPoints%230",
        "identity": "geometry.textPoints#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.window%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "geometry.window",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 195,
          "exported": false,
          "identity": "geometry.window#0",
          "kind": "VariableDeclaration",
          "name": "window",
          "parameters": [],
          "qualified_name": "geometry.window",
          "returns": null,
          "start_line": 195
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 195,
          "start_line": 195
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/geometry.window%230",
        "identity": "geometry.window#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/getCircle%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "getCircle",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 97,
          "exported": false,
          "identity": "getCircle#0",
          "kind": "FunctionDeclaration",
          "name": "getCircle",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "which",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "getCircle",
          "returns": null,
          "start_line": 93
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 97,
          "start_line": 93
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/getCircle%230",
        "identity": "getCircle#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/getCircle.frame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "getCircle.frame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 95,
          "exported": false,
          "identity": "getCircle.frame#0",
          "kind": "VariableDeclaration",
          "name": "frame",
          "parameters": [],
          "qualified_name": "getCircle.frame",
          "returns": null,
          "start_line": 95
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 95,
          "start_line": 95
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/getCircle.frame%230",
        "identity": "getCircle.frame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/getFrame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "getFrame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 92,
          "exported": false,
          "identity": "getFrame#0",
          "kind": "FunctionDeclaration",
          "name": "getFrame",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "getFrame",
          "returns": null,
          "start_line": 87
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 92,
          "start_line": 87
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/getFrame%230",
        "identity": "getFrame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace%230/fact/comment/lines%3A310-310/20",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "20",
        "value": {
          "attachment": "lexically-enclosing-symbol",
          "end_line": 310,
          "identity": "importWorkspace#0",
          "owner": "importWorkspace",
          "start_line": 310,
          "text": "// Copy only validated fields into fresh containers, never merge imported keys."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 310,
          "start_line": 310
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace%230",
        "identity": "importWorkspace#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 320,
          "exported": false,
          "identity": "importWorkspace#0",
          "kind": "FunctionDeclaration",
          "name": "importWorkspace",
          "parameters": [
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "importWorkspace",
          "returns": null,
          "start_line": 299
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 320,
          "start_line": 299
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace%230",
        "identity": "importWorkspace#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace._%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace._",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 308,
          "exported": false,
          "identity": "importWorkspace._#0",
          "kind": "VariableDeclaration",
          "name": "_",
          "parameters": [],
          "qualified_name": "importWorkspace._",
          "returns": null,
          "start_line": 308
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 308,
          "start_line": 308
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace._%230",
        "identity": "importWorkspace._#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.frame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace.frame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 313,
          "exported": false,
          "identity": "importWorkspace.frame#0",
          "kind": "VariableDeclaration",
          "name": "frame",
          "parameters": [],
          "qualified_name": "importWorkspace.frame",
          "returns": null,
          "start_line": 313
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 313,
          "start_line": 313
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.frame%230",
        "identity": "importWorkspace.frame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.frames%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace.frames",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 311,
          "exported": false,
          "identity": "importWorkspace.frames#0",
          "kind": "VariableDeclaration",
          "name": "frames",
          "parameters": [],
          "qualified_name": "importWorkspace.frames",
          "returns": null,
          "start_line": 311
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 311,
          "start_line": 311
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.frames%230",
        "identity": "importWorkspace.frames#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.glyph%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace.glyph",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 302,
          "exported": false,
          "identity": "importWorkspace.glyph#0",
          "kind": "VariableDeclaration",
          "name": "glyph",
          "parameters": [],
          "qualified_name": "importWorkspace.glyph",
          "returns": null,
          "start_line": 302
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 302,
          "start_line": 302
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.glyph%230",
        "identity": "importWorkspace.glyph#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.old%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace.old",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 313,
          "exported": false,
          "identity": "importWorkspace.old#0",
          "kind": "VariableDeclaration",
          "name": "old",
          "parameters": [],
          "qualified_name": "importWorkspace.old",
          "returns": null,
          "start_line": 313
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 313,
          "start_line": 313
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.old%230",
        "identity": "importWorkspace.old#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.point%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace.point",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 303,
          "exported": false,
          "identity": "importWorkspace.point#0",
          "kind": "VariableDeclaration",
          "name": "point",
          "parameters": [],
          "qualified_name": "importWorkspace.point",
          "returns": null,
          "start_line": 303
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 303,
          "start_line": 303
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.point%230",
        "identity": "importWorkspace.point#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.raw%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace.raw",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 307,
          "exported": false,
          "identity": "importWorkspace.raw#0",
          "kind": "VariableDeclaration",
          "name": "raw",
          "parameters": [],
          "qualified_name": "importWorkspace.raw",
          "returns": null,
          "start_line": 307
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 307,
          "start_line": 307
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.raw%230",
        "identity": "importWorkspace.raw#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.utf8Bytes%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "importWorkspace.utf8Bytes",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 301,
          "exported": false,
          "identity": "importWorkspace.utf8Bytes#0",
          "kind": "VariableDeclaration",
          "name": "utf8Bytes",
          "parameters": [],
          "qualified_name": "importWorkspace.utf8Bytes",
          "returns": null,
          "start_line": 301
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 301,
          "start_line": 301
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/importWorkspace.utf8Bytes%230",
        "identity": "importWorkspace.utf8Bytes#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/inspectText%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "inspectText",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 174,
          "exported": false,
          "identity": "inspectText#0",
          "kind": "FunctionDeclaration",
          "name": "inspectText",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "inspectText",
          "returns": null,
          "start_line": 174
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 174,
          "start_line": 174
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/inspectText%230",
        "identity": "inspectText#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/inspectText%230/fact/documentation/2",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Code-point positions are distinct from UTF-16 offsets; both are retained.",
          "end_line": 173,
          "identity": "inspectText#0",
          "owner": "inspectText",
          "start_line": 173,
          "tags": [],
          "text": "/** Code-point positions are distinct from UTF-16 offsets; both are retained. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 173,
          "start_line": 173
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/inspectText%230",
        "identity": "inspectText#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/inventories%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "inventories",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 39,
          "exported": false,
          "identity": "inventories#0",
          "kind": "VariableDeclaration",
          "name": "inventories",
          "parameters": [],
          "qualified_name": "inventories",
          "returns": null,
          "start_line": 35
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 39,
          "start_line": 35
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/inventories%230",
        "identity": "inventories#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/keys%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "keys",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 51,
          "exported": false,
          "identity": "keys#0",
          "kind": "FunctionDeclaration",
          "name": "keys",
          "parameters": [
            {
              "default": null,
              "name": "value",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "names",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "where",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "keys",
          "returns": null,
          "start_line": 47
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 51,
          "start_line": 47
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/keys%230",
        "identity": "keys#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/keys.actual%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "keys.actual",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 49,
          "exported": false,
          "identity": "keys.actual#0",
          "kind": "VariableDeclaration",
          "name": "actual",
          "parameters": [],
          "qualified_name": "keys.actual",
          "returns": null,
          "start_line": 49
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 49,
          "start_line": 49
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/keys.actual%230",
        "identity": "keys.actual#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/kind%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "kind",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 152,
          "exported": false,
          "identity": "kind#0",
          "kind": "FunctionDeclaration",
          "name": "kind",
          "parameters": [
            {
              "default": null,
              "name": "glyph",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "kind",
          "returns": null,
          "start_line": 143
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 152,
          "start_line": 143
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/kind%230",
        "identity": "kind#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "nest",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 123,
          "exported": false,
          "identity": "nest#0",
          "kind": "FunctionDeclaration",
          "name": "nest",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "parentId",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "which",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": "'Nested frame'",
              "name": "label",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": "''",
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "nest",
          "returns": null,
          "start_line": 110
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 123,
          "start_line": 110
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest%230",
        "identity": "nest#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest%230/fact/documentation/1",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Attach a new independent frame to one retained parent-circle interior.",
          "end_line": 109,
          "identity": "nest#0",
          "owner": "nest",
          "start_line": 109,
          "tags": [],
          "text": "/** Attach a new independent frame to one retained parent-circle interior. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 109,
          "start_line": 109
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest%230",
        "identity": "nest#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest.child%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "nest.child",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 118,
          "exported": false,
          "identity": "nest.child#0",
          "kind": "VariableDeclaration",
          "name": "child",
          "parameters": [],
          "qualified_name": "nest.child",
          "returns": null,
          "start_line": 118
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 118,
          "start_line": 118
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest.child%230",
        "identity": "nest.child#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest.counter%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "nest.counter",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 115,
          "exported": false,
          "identity": "nest.counter#0",
          "kind": "VariableDeclaration",
          "name": "counter",
          "parameters": [],
          "qualified_name": "nest.counter",
          "returns": null,
          "start_line": 115
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 115,
          "start_line": 115
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest.counter%230",
        "identity": "nest.counter#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest.id%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "nest.id",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 115,
          "exported": false,
          "identity": "nest.id#0",
          "kind": "VariableDeclaration",
          "name": "id",
          "parameters": [],
          "qualified_name": "nest.id",
          "returns": null,
          "start_line": 115
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 115,
          "start_line": 115
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nest.id%230",
        "identity": "nest.id#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nextNumber%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "nextNumber",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 73,
          "exported": false,
          "identity": "nextNumber#0",
          "kind": "FunctionDeclaration",
          "name": "nextNumber",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "nextNumber",
          "returns": null,
          "start_line": 70
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 73,
          "start_line": 70
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/nextNumber%230",
        "identity": "nextNumber#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 172,
          "exported": false,
          "identity": "occurrences#0",
          "kind": "FunctionDeclaration",
          "name": "occurrences",
          "parameters": [
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "identity",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "occurrences",
          "returns": null,
          "start_line": 158
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 172,
          "start_line": 158
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences%230",
        "identity": "occurrences#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.bearing%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences.bearing",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 162,
          "exported": false,
          "identity": "occurrences.bearing#0",
          "kind": "VariableDeclaration",
          "name": "bearing",
          "parameters": [],
          "qualified_name": "occurrences.bearing",
          "returns": null,
          "start_line": 162
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 162,
          "start_line": 162
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.bearing%230",
        "identity": "occurrences.bearing#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.found%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences.found",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 164,
          "exported": false,
          "identity": "occurrences.found#0",
          "kind": "VariableDeclaration",
          "name": "found",
          "parameters": [],
          "qualified_name": "occurrences.found",
          "returns": null,
          "start_line": 164
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 164,
          "start_line": 164
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.found%230",
        "identity": "occurrences.found#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.inventory%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences.inventory",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 162,
          "exported": false,
          "identity": "occurrences.inventory#0",
          "kind": "VariableDeclaration",
          "name": "inventory",
          "parameters": [],
          "qualified_name": "occurrences.inventory",
          "returns": null,
          "start_line": 162
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 162,
          "start_line": 162
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.inventory%230",
        "identity": "occurrences.inventory#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.key%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences.key",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 163,
          "exported": false,
          "identity": "occurrences.key#0",
          "kind": "VariableDeclaration",
          "name": "key",
          "parameters": [],
          "qualified_name": "occurrences.key",
          "returns": null,
          "start_line": 163
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 163,
          "start_line": 163
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.key%230",
        "identity": "occurrences.key#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.normalized%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences.normalized",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 161,
          "exported": false,
          "identity": "occurrences.normalized#0",
          "kind": "VariableDeclaration",
          "name": "normalized",
          "parameters": [],
          "qualified_name": "occurrences.normalized",
          "returns": null,
          "start_line": 161
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 161,
          "start_line": 161
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.normalized%230",
        "identity": "occurrences.normalized#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.occurrence%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences.occurrence",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 168,
          "exported": false,
          "identity": "occurrences.occurrence#0",
          "kind": "VariableDeclaration",
          "name": "occurrence",
          "parameters": [],
          "qualified_name": "occurrences.occurrence",
          "returns": null,
          "start_line": 168
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 168,
          "start_line": 168
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.occurrence%230",
        "identity": "occurrences.occurrence#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.offset%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences.offset",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 159,
          "exported": false,
          "identity": "occurrences.offset#0",
          "kind": "VariableDeclaration",
          "name": "offset",
          "parameters": [],
          "qualified_name": "occurrences.offset",
          "returns": null,
          "start_line": 159
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 159,
          "start_line": 159
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.offset%230",
        "identity": "occurrences.offset#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.position%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "occurrences.position",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 167,
          "exported": false,
          "identity": "occurrences.position#0",
          "kind": "VariableDeclaration",
          "name": "position",
          "parameters": [],
          "qualified_name": "occurrences.position",
          "returns": null,
          "start_line": 167
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 167,
          "start_line": 167
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/occurrences.position%230",
        "identity": "occurrences.position#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/own%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "own",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 42,
          "exported": false,
          "identity": "own#0",
          "kind": "VariableDeclaration",
          "name": "own",
          "parameters": [],
          "qualified_name": "own",
          "returns": null,
          "start_line": 42
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 42,
          "start_line": 42
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/own%230",
        "identity": "own#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/pointAt%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "pointAt",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 157,
          "exported": false,
          "identity": "pointAt#0",
          "kind": "FunctionDeclaration",
          "name": "pointAt",
          "parameters": [
            {
              "default": null,
              "name": "index",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "count",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "radius",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "pointAt",
          "returns": null,
          "start_line": 154
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 157,
          "start_line": 154
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/pointAt%230",
        "identity": "pointAt#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/pointAt.angle%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "pointAt.angle",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 155,
          "exported": false,
          "identity": "pointAt.angle#0",
          "kind": "VariableDeclaration",
          "name": "angle",
          "parameters": [],
          "qualified_name": "pointAt.angle",
          "returns": null,
          "start_line": 155
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 155,
          "start_line": 155
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/pointAt.angle%230",
        "identity": "pointAt.angle#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/record%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "record",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "record#0",
          "kind": "VariableDeclaration",
          "name": "record",
          "parameters": [],
          "qualified_name": "record",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/record%230",
        "identity": "record#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/sequence%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "sequence",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 186,
          "exported": false,
          "identity": "sequence#0",
          "kind": "FunctionDeclaration",
          "name": "sequence",
          "parameters": [
            {
              "default": null,
              "name": "points",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "kindName",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "sequence",
          "returns": null,
          "start_line": 184
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 186,
          "start_line": 184
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/sequence%230",
        "identity": "sequence#0",
        "scope": "symbol"
      }
    }
  ],
  [
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setContext%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "setContext",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 131,
          "exported": false,
          "identity": "setContext#0",
          "kind": "FunctionDeclaration",
          "name": "setContext",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "patch",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "setContext",
          "returns": null,
          "start_line": 124
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 131,
          "start_line": 124
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setContext%230",
        "identity": "setContext#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setContext.center%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "setContext.center",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 127,
          "exported": false,
          "identity": "setContext.center#0",
          "kind": "VariableDeclaration",
          "name": "center",
          "parameters": [],
          "qualified_name": "setContext.center",
          "returns": null,
          "start_line": 127
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 127,
          "start_line": 127
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setContext.center%230",
        "identity": "setContext.center#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setContext.frame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "setContext.frame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 125,
          "exported": false,
          "identity": "setContext.frame#0",
          "kind": "VariableDeclaration",
          "name": "frame",
          "parameters": [],
          "qualified_name": "setContext.frame",
          "returns": null,
          "start_line": 125
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 125,
          "start_line": 125
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setContext.frame%230",
        "identity": "setContext.frame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setContext.scale%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "setContext.scale",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 128,
          "exported": false,
          "identity": "setContext.scale#0",
          "kind": "VariableDeclaration",
          "name": "scale",
          "parameters": [],
          "qualified_name": "setContext.scale",
          "returns": null,
          "start_line": 128
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 128,
          "start_line": 128
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setContext.scale%230",
        "identity": "setContext.scale#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setText%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "setText",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 103,
          "exported": false,
          "identity": "setText#0",
          "kind": "FunctionDeclaration",
          "name": "setText",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "setText",
          "returns": null,
          "start_line": 98
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 103,
          "start_line": 98
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setText%230",
        "identity": "setText#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setText.frame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "setText.frame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 99,
          "exported": false,
          "identity": "setText.frame#0",
          "kind": "VariableDeclaration",
          "name": "frame",
          "parameters": [],
          "qualified_name": "setText.frame",
          "returns": null,
          "start_line": 99
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 99,
          "start_line": 99
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/setText.frame%230",
        "identity": "setText.frame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/textValue%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "textValue",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 57,
          "exported": false,
          "identity": "textValue#0",
          "kind": "FunctionDeclaration",
          "name": "textValue",
          "parameters": [
            {
              "default": null,
              "name": "value",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "max",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "where",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "nonempty",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "textValue",
          "returns": null,
          "start_line": 52
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 57,
          "start_line": 52
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/textValue%230",
        "identity": "textValue#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/toggleCircle%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "toggleCircle",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 108,
          "exported": false,
          "identity": "toggleCircle#0",
          "kind": "FunctionDeclaration",
          "name": "toggleCircle",
          "parameters": [
            {
              "default": null,
              "name": "ws",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "which",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "toggleCircle",
          "returns": null,
          "start_line": 104
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 108,
          "start_line": 104
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/toggleCircle%230",
        "identity": "toggleCircle#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 294,
          "exported": false,
          "identity": "validate#0",
          "kind": "FunctionDeclaration",
          "name": "validate",
          "parameters": [
            {
              "default": null,
              "name": "value",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "validate",
          "returns": null,
          "start_line": 230
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 294,
          "start_line": 230
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate%230",
        "identity": "validate#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate%230/fact/documentation/5",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.documentation-comment",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "documentation",
      "native": {
        "id": null,
        "value": {
          "description": "Validate a bounded JSON data tree without loading any executable content.",
          "end_line": 229,
          "identity": "validate#0",
          "owner": "validate",
          "start_line": 229,
          "tags": [],
          "text": "/** Validate a bounded JSON data tree without loading any executable content. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 229,
          "start_line": 229
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "declared",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate%230",
        "identity": "validate#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.circle%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.circle",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 266,
          "exported": false,
          "identity": "validate.circle#0",
          "kind": "VariableDeclaration",
          "name": "circle",
          "parameters": [],
          "qualified_name": "validate.circle",
          "returns": null,
          "start_line": 266
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 266,
          "start_line": 266
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.circle%230",
        "identity": "validate.circle#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.definitions%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.definitions",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 240,
          "exported": false,
          "identity": "validate.definitions#0",
          "kind": "VariableDeclaration",
          "name": "definitions",
          "parameters": [],
          "qualified_name": "validate.definitions",
          "returns": null,
          "start_line": 240
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 240,
          "start_line": 240
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.definitions%230",
        "identity": "validate.definitions#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.edge%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.edge",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 280,
          "exported": false,
          "identity": "validate.edge#0",
          "kind": "VariableDeclaration",
          "name": "edge",
          "parameters": [],
          "qualified_name": "validate.edge",
          "returns": null,
          "start_line": 280
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 280,
          "start_line": 280
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.edge%230",
        "identity": "validate.edge#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.frame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.frame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 244,
          "exported": false,
          "identity": "validate.frame#0",
          "kind": "VariableDeclaration",
          "name": "frame",
          "parameters": [],
          "qualified_name": "validate.frame",
          "returns": null,
          "start_line": 244
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 244,
          "start_line": 244
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.frame%230",
        "identity": "validate.frame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.highestId%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.highestId",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 239,
          "exported": false,
          "identity": "validate.highestId#0",
          "kind": "VariableDeclaration",
          "name": "highestId",
          "parameters": [],
          "qualified_name": "validate.highestId",
          "returns": null,
          "start_line": 239
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 239,
          "start_line": 239
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.highestId%230",
        "identity": "validate.highestId#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.incoming%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.incoming",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 240,
          "exported": false,
          "identity": "validate.incoming#0",
          "kind": "VariableDeclaration",
          "name": "incoming",
          "parameters": [],
          "qualified_name": "validate.incoming",
          "returns": null,
          "start_line": 240
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 240,
          "start_line": 240
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.incoming%230",
        "identity": "validate.incoming#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.names%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.names",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 235,
          "exported": false,
          "identity": "validate.names#0",
          "kind": "VariableDeclaration",
          "name": "names",
          "parameters": [],
          "qualified_name": "validate.names",
          "returns": null,
          "start_line": 235
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 235,
          "start_line": 235
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.names%230",
        "identity": "validate.names#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.parent%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.parent",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 280,
          "exported": false,
          "identity": "validate.parent#0",
          "kind": "VariableDeclaration",
          "name": "parent",
          "parameters": [],
          "qualified_name": "validate.parent",
          "returns": null,
          "start_line": 280
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 280,
          "start_line": 280
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.parent%230",
        "identity": "validate.parent#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.unique%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.unique",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 268,
          "exported": false,
          "identity": "validate.unique#0",
          "kind": "VariableDeclaration",
          "name": "unique",
          "parameters": [],
          "qualified_name": "validate.unique",
          "returns": null,
          "start_line": 268
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 268,
          "start_line": 268
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.unique%230",
        "identity": "validate.unique#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.visit%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.visit",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 290,
          "exported": false,
          "identity": "validate.visit#0",
          "kind": "FunctionDeclaration",
          "name": "visit",
          "parameters": [
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "ancestors",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "validate.visit",
          "returns": null,
          "start_line": 285
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 290,
          "start_line": 285
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.visit%230",
        "identity": "validate.visit#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.visit.path%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.visit.path",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 288,
          "exported": false,
          "identity": "validate.visit.path#0",
          "kind": "VariableDeclaration",
          "name": "path",
          "parameters": [],
          "qualified_name": "validate.visit.path",
          "returns": null,
          "start_line": 288
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 288,
          "start_line": 288
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.visit.path%230",
        "identity": "validate.visit.path#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.visited%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "validate.visited",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 284,
          "exported": false,
          "identity": "validate.visited#0",
          "kind": "VariableDeclaration",
          "name": "visited",
          "parameters": [],
          "qualified_name": "validate.visited",
          "returns": null,
          "start_line": 284
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "5bd38ec9941389f9606a522ed1d7daf0081b2a92d270827584f908f21321b501",
        "file": "src/model.js",
        "location": {
          "end_line": 284,
          "start_line": 284
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/src/model.js#subject/symbol/validate.visited%230",
        "identity": "validate.visited#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js/fact/comment/lines%3A1-2/0",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "0",
        "value": {
          "attachment": "module-trivia",
          "end_line": 2,
          "identity": null,
          "owner": null,
          "start_line": 1,
          "text": "/* The model owns geometry and mutations. This interface binds native browser\n * controls to that model. Device storage is a local cache; JSON is portable. */"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 2,
          "start_line": 1
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js",
        "identity": "web/app.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js/fact/comment/lines%3A3-3/1",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "1",
        "value": {
          "attachment": "module-trivia",
          "end_line": 3,
          "identity": null,
          "owner": null,
          "start_line": 3,
          "text": "// === CONTRACTS ==="
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 3,
          "start_line": 3
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js",
        "identity": "web/app.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js/fact/comment/lines%3A4-4/2",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "2",
        "value": {
          "attachment": "module-trivia",
          "end_line": 4,
          "identity": null,
          "owner": null,
          "start_line": 4,
          "text": "// id: whole_fold"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 4,
          "start_line": 4
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js",
        "identity": "web/app.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js/fact/comment/lines%3A5-5/3",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "3",
        "value": {
          "attachment": "module-trivia",
          "end_line": 5,
          "identity": null,
          "owner": null,
          "start_line": 5,
          "text": "//   summary: Apply native foldScale to all glyphs, definition interiors and nested attachments."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 5,
          "start_line": 5
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js",
        "identity": "web/app.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js/fact/comment/lines%3A6-6/4",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "4",
        "value": {
          "attachment": "module-trivia",
          "end_line": 6,
          "identity": null,
          "owner": null,
          "start_line": 6,
          "text": "// id: validated_import"
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 6,
          "start_line": 6
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js",
        "identity": "web/app.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js/fact/comment/lines%3A7-7/5",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "5",
        "value": {
          "attachment": "module-trivia",
          "end_line": 7,
          "identity": null,
          "owner": null,
          "start_line": 7,
          "text": "//   summary: Validate before replacing current state; failed imports leave it intact."
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 7,
          "start_line": 7
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js",
        "identity": "web/app.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js/fact/comment/lines%3A8-8/6",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "comment",
      "native": {
        "id": "6",
        "value": {
          "attachment": "module-trivia",
          "end_line": 8,
          "identity": null,
          "owner": null,
          "start_line": 8,
          "text": "// === END CONTRACTS ==="
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 8,
          "start_line": 8
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/module/web%2Fapp.js",
        "identity": "web/app.js",
        "scope": "module"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/%24%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "$",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 10,
          "exported": false,
          "identity": "$#0",
          "kind": "VariableDeclaration",
          "name": "$",
          "parameters": [],
          "qualified_name": "$",
          "returns": null,
          "start_line": 10
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 10,
          "start_line": 10
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/%24%230",
        "identity": "$#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/C%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "C",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 12,
          "exported": false,
          "identity": "C#0",
          "kind": "VariableDeclaration",
          "name": "C",
          "parameters": [],
          "qualified_name": "C",
          "returns": null,
          "start_line": 12
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 12,
          "start_line": 12
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/C%230",
        "identity": "C#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/KEY%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "KEY",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 10,
          "exported": false,
          "identity": "KEY#0",
          "kind": "VariableDeclaration",
          "name": "KEY",
          "parameters": [],
          "qualified_name": "KEY",
          "returns": null,
          "start_line": 10
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 10,
          "start_line": 10
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/KEY%230",
        "identity": "KEY#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/L%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "L",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 12,
          "exported": false,
          "identity": "L#0",
          "kind": "VariableDeclaration",
          "name": "L",
          "parameters": [],
          "qualified_name": "L",
          "returns": null,
          "start_line": 12
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 12,
          "start_line": 12
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/L%230",
        "identity": "L#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/M%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "M",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 10,
          "exported": false,
          "identity": "M#0",
          "kind": "VariableDeclaration",
          "name": "M",
          "parameters": [],
          "qualified_name": "M",
          "returns": null,
          "start_line": 10
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 10,
          "start_line": 10
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/M%230",
        "identity": "M#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/NS%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "NS",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 10,
          "exported": false,
          "identity": "NS#0",
          "kind": "VariableDeclaration",
          "name": "NS",
          "parameters": [],
          "qualified_name": "NS",
          "returns": null,
          "start_line": 10
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 10,
          "start_line": 10
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/NS%230",
        "identity": "NS#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/a%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "a",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 50,
          "exported": false,
          "identity": "a#0",
          "kind": "VariableDeclaration",
          "name": "a",
          "parameters": [],
          "qualified_name": "a",
          "returns": null,
          "start_line": 50
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 50,
          "start_line": 50
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/a%230",
        "identity": "a#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/blob%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "blob",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 50,
          "exported": false,
          "identity": "blob#0",
          "kind": "VariableDeclaration",
          "name": "blob",
          "parameters": [],
          "qualified_name": "blob",
          "returns": null,
          "start_line": 50
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 50,
          "start_line": 50
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/blob%230",
        "identity": "blob#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/current%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "current",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 21,
          "exported": false,
          "identity": "current#0",
          "kind": "FunctionDeclaration",
          "name": "current",
          "parameters": [],
          "qualified_name": "current",
          "returns": null,
          "start_line": 21
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 21,
          "start_line": 21
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/current%230",
        "identity": "current#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/currentFrame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "currentFrame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 14,
          "exported": false,
          "identity": "currentFrame#0",
          "kind": "VariableDeclaration",
          "name": "currentFrame",
          "parameters": [],
          "qualified_name": "currentFrame",
          "returns": null,
          "start_line": 14
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 14,
          "start_line": 14
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/currentFrame%230",
        "identity": "currentFrame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/descriptions%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "descriptions",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 13,
          "exported": false,
          "identity": "descriptions#0",
          "kind": "VariableDeclaration",
          "name": "descriptions",
          "parameters": [],
          "qualified_name": "descriptions",
          "returns": null,
          "start_line": 13
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 13,
          "start_line": 13
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/descriptions%230",
        "identity": "descriptions#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drafts%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drafts",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 14,
          "exported": false,
          "identity": "drafts#0",
          "kind": "VariableDeclaration",
          "name": "drafts",
          "parameters": [],
          "qualified_name": "drafts",
          "returns": null,
          "start_line": 14
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 14,
          "start_line": 14
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drafts%230",
        "identity": "drafts#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 41,
          "exported": false,
          "identity": "drawFrame#0",
          "kind": "FunctionDeclaration",
          "name": "drawFrame",
          "parameters": [
            {
              "default": null,
              "name": "parent",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": "0",
              "name": "depth",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "drawFrame",
          "returns": null,
          "start_line": 28
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 41,
          "start_line": 28
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame%230",
        "identity": "drawFrame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.a",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 33,
          "exported": false,
          "identity": "drawFrame.a#0",
          "kind": "VariableDeclaration",
          "name": "a",
          "parameters": [],
          "qualified_name": "drawFrame.a",
          "returns": null,
          "start_line": 33
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 33,
          "start_line": 33
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%230",
        "identity": "drawFrame.a#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%231/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.a",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 34,
          "exported": false,
          "identity": "drawFrame.a#1",
          "kind": "VariableDeclaration",
          "name": "a",
          "parameters": [],
          "qualified_name": "drawFrame.a",
          "returns": null,
          "start_line": 34
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 34,
          "start_line": 34
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%231",
        "identity": "drawFrame.a#1",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%232/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.a",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 35,
          "exported": false,
          "identity": "drawFrame.a#2",
          "kind": "VariableDeclaration",
          "name": "a",
          "parameters": [],
          "qualified_name": "drawFrame.a",
          "returns": null,
          "start_line": 35
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 35,
          "start_line": 35
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%232",
        "identity": "drawFrame.a#2",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%233/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.a",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 36,
          "exported": false,
          "identity": "drawFrame.a#3",
          "kind": "VariableDeclaration",
          "name": "a",
          "parameters": [],
          "qualified_name": "drawFrame.a",
          "returns": null,
          "start_line": 36
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 36,
          "start_line": 36
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%233",
        "identity": "drawFrame.a#3",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%234/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.a",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 36,
          "exported": false,
          "identity": "drawFrame.a#4",
          "kind": "VariableDeclaration",
          "name": "a",
          "parameters": [],
          "qualified_name": "drawFrame.a",
          "returns": null,
          "start_line": 36
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 36,
          "start_line": 36
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.a%234",
        "identity": "drawFrame.a#4",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.active%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.active",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 30,
          "exported": false,
          "identity": "drawFrame.active#0",
          "kind": "VariableDeclaration",
          "name": "active",
          "parameters": [],
          "qualified_name": "drawFrame.active",
          "returns": null,
          "start_line": 30
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 30,
          "start_line": 30
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.active%230",
        "identity": "drawFrame.active#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.b%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.b",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 33,
          "exported": false,
          "identity": "drawFrame.b#0",
          "kind": "VariableDeclaration",
          "name": "b",
          "parameters": [],
          "qualified_name": "drawFrame.b",
          "returns": null,
          "start_line": 33
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 33,
          "start_line": 33
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.b%230",
        "identity": "drawFrame.b#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.b%231/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.b",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 36,
          "exported": false,
          "identity": "drawFrame.b#1",
          "kind": "VariableDeclaration",
          "name": "b",
          "parameters": [],
          "qualified_name": "drawFrame.b",
          "returns": null,
          "start_line": 36
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 36,
          "start_line": 36
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.b%231",
        "identity": "drawFrame.b#1",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.badge%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.badge",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 38,
          "exported": false,
          "identity": "drawFrame.badge#0",
          "kind": "VariableDeclaration",
          "name": "badge",
          "parameters": [],
          "qualified_name": "drawFrame.badge",
          "returns": null,
          "start_line": 38
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 38,
          "start_line": 38
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.badge%230",
        "identity": "drawFrame.badge#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.c%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.c",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 30,
          "exported": false,
          "identity": "drawFrame.c#0",
          "kind": "VariableDeclaration",
          "name": "c",
          "parameters": [],
          "qualified_name": "drawFrame.c",
          "returns": null,
          "start_line": 30
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 30,
          "start_line": 30
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.c%230",
        "identity": "drawFrame.c#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.child%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.child",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 38,
          "exported": false,
          "identity": "drawFrame.child#0",
          "kind": "VariableDeclaration",
          "name": "child",
          "parameters": [],
          "qualified_name": "drawFrame.child",
          "returns": null,
          "start_line": 38
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 38,
          "start_line": 38
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.child%230",
        "identity": "drawFrame.child#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.factor%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.factor",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 38,
          "exported": false,
          "identity": "drawFrame.factor#0",
          "kind": "VariableDeclaration",
          "name": "factor",
          "parameters": [],
          "qualified_name": "drawFrame.factor",
          "returns": null,
          "start_line": 38
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 38,
          "start_line": 38
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.factor%230",
        "identity": "drawFrame.factor#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.frame%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.frame",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 29,
          "exported": false,
          "identity": "drawFrame.frame#0",
          "kind": "VariableDeclaration",
          "name": "frame",
          "parameters": [],
          "qualified_name": "drawFrame.frame",
          "returns": null,
          "start_line": 29
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 29,
          "start_line": 29
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.frame%230",
        "identity": "drawFrame.frame#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.g%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.g",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 35,
          "exported": false,
          "identity": "drawFrame.g#0",
          "kind": "VariableDeclaration",
          "name": "g",
          "parameters": [],
          "qualified_name": "drawFrame.g",
          "returns": null,
          "start_line": 35
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 35,
          "start_line": 35
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.g%230",
        "identity": "drawFrame.g#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.geo%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.geo",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 30,
          "exported": false,
          "identity": "drawFrame.geo#0",
          "kind": "VariableDeclaration",
          "name": "geo",
          "parameters": [],
          "qualified_name": "drawFrame.geo",
          "returns": null,
          "start_line": 30
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 30,
          "start_line": 30
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.geo%230",
        "identity": "drawFrame.geo#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.group%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.group",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 31,
          "exported": false,
          "identity": "drawFrame.group#0",
          "kind": "VariableDeclaration",
          "name": "group",
          "parameters": [],
          "qualified_name": "drawFrame.group",
          "returns": null,
          "start_line": 31
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 31,
          "start_line": 31
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.group%230",
        "identity": "drawFrame.group#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.index%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.index",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 33,
          "exported": false,
          "identity": "drawFrame.index#0",
          "kind": "VariableDeclaration",
          "name": "index",
          "parameters": [],
          "qualified_name": "drawFrame.index",
          "returns": null,
          "start_line": 33
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 33,
          "start_line": 33
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.index%230",
        "identity": "drawFrame.index#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.inner%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.inner",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 36,
          "exported": false,
          "identity": "drawFrame.inner#0",
          "kind": "VariableDeclaration",
          "name": "inner",
          "parameters": [],
          "qualified_name": "drawFrame.inner",
          "returns": null,
          "start_line": 36
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 36,
          "start_line": 36
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.inner%230",
        "identity": "drawFrame.inner#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.l%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.l",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 30,
          "exported": false,
          "identity": "drawFrame.l#0",
          "kind": "VariableDeclaration",
          "name": "l",
          "parameters": [],
          "qualified_name": "drawFrame.l",
          "returns": null,
          "start_line": 30
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 30,
          "start_line": 30
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.l%230",
        "identity": "drawFrame.l#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.n%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.n",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 36,
          "exported": false,
          "identity": "drawFrame.n#0",
          "kind": "VariableDeclaration",
          "name": "n",
          "parameters": [],
          "qualified_name": "drawFrame.n",
          "returns": null,
          "start_line": 36
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 36,
          "start_line": 36
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.n%230",
        "identity": "drawFrame.n#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.nested%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.nested",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 38,
          "exported": false,
          "identity": "drawFrame.nested#0",
          "kind": "VariableDeclaration",
          "name": "nested",
          "parameters": [],
          "qualified_name": "drawFrame.nested",
          "returns": null,
          "start_line": 38
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 38,
          "start_line": 38
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.nested%230",
        "identity": "drawFrame.nested#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.order%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.order",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 29,
          "exported": false,
          "identity": "drawFrame.order#0",
          "kind": "VariableDeclaration",
          "name": "order",
          "parameters": [],
          "qualified_name": "drawFrame.order",
          "returns": null,
          "start_line": 29
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 29,
          "start_line": 29
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.order%230",
        "identity": "drawFrame.order#0",
        "scope": "symbol"
      }
    }
  ],
  [
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.origin%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.origin",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 31,
          "exported": false,
          "identity": "drawFrame.origin#0",
          "kind": "VariableDeclaration",
          "name": "origin",
          "parameters": [],
          "qualified_name": "drawFrame.origin",
          "returns": null,
          "start_line": 31
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 31,
          "start_line": 31
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.origin%230",
        "identity": "drawFrame.origin#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.p%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.p",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 38,
          "exported": false,
          "identity": "drawFrame.p#0",
          "kind": "VariableDeclaration",
          "name": "p",
          "parameters": [],
          "qualified_name": "drawFrame.p",
          "returns": null,
          "start_line": 38
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 38,
          "start_line": 38
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.p%230",
        "identity": "drawFrame.p#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.points%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.points",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 36,
          "exported": false,
          "identity": "drawFrame.points#0",
          "kind": "VariableDeclaration",
          "name": "points",
          "parameters": [],
          "qualified_name": "drawFrame.points",
          "returns": null,
          "start_line": 36
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 36,
          "start_line": 36
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.points%230",
        "identity": "drawFrame.points#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.space%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.space",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 34,
          "exported": false,
          "identity": "drawFrame.space#0",
          "kind": "VariableDeclaration",
          "name": "space",
          "parameters": [],
          "qualified_name": "drawFrame.space",
          "returns": null,
          "start_line": 34
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 34,
          "start_line": 34
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.space%230",
        "identity": "drawFrame.space#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.visible%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "drawFrame.visible",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 35,
          "exported": false,
          "identity": "drawFrame.visible#0",
          "kind": "VariableDeclaration",
          "name": "visible",
          "parameters": [],
          "qualified_name": "drawFrame.visible",
          "returns": null,
          "start_line": 35
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 35,
          "start_line": 35
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/drawFrame.visible%230",
        "identity": "drawFrame.visible#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/e%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "e",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 18,
          "exported": false,
          "identity": "e#0",
          "kind": "VariableDeclaration",
          "name": "e",
          "parameters": [],
          "qualified_name": "e",
          "returns": null,
          "start_line": 18
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 18,
          "start_line": 18
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/e%230",
        "identity": "e#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/e%231/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "e",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 50,
          "exported": false,
          "identity": "e#1",
          "kind": "VariableDeclaration",
          "name": "e",
          "parameters": [],
          "qualified_name": "e",
          "returns": null,
          "start_line": 50
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 50,
          "start_line": 50
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/e%231",
        "identity": "e#1",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/enter%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "enter",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 23,
          "exported": false,
          "identity": "enter#0",
          "kind": "FunctionDeclaration",
          "name": "enter",
          "parameters": [
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "enter",
          "returns": null,
          "start_line": 23
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 23,
          "start_line": 23
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/enter%230",
        "identity": "enter#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/error%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "error",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 51,
          "exported": false,
          "identity": "error#0",
          "kind": "VariableDeclaration",
          "name": "error",
          "parameters": [],
          "qualified_name": "error",
          "returns": null,
          "start_line": 51
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 51,
          "start_line": 51
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/error%230",
        "identity": "error#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/file%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "file",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 51,
          "exported": false,
          "identity": "file#0",
          "kind": "VariableDeclaration",
          "name": "file",
          "parameters": [],
          "qualified_name": "file",
          "returns": null,
          "start_line": 51
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 51,
          "start_line": 51
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/file%230",
        "identity": "file#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/focus%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "focus",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 22,
          "exported": false,
          "identity": "focus#0",
          "kind": "FunctionDeclaration",
          "name": "focus",
          "parameters": [
            {
              "default": null,
              "name": "id",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "focus",
          "returns": null,
          "start_line": 22
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 22,
          "start_line": 22
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/focus%230",
        "identity": "focus#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/glyph%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "glyph",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 24,
          "exported": false,
          "identity": "glyph#0",
          "kind": "FunctionDeclaration",
          "name": "glyph",
          "parameters": [
            {
              "default": null,
              "name": "g",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "glyph",
          "returns": null,
          "start_line": 24
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 24,
          "start_line": 24
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/glyph%230",
        "identity": "glyph#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/label%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "label",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 27,
          "exported": false,
          "identity": "label#0",
          "kind": "FunctionDeclaration",
          "name": "label",
          "parameters": [
            {
              "default": null,
              "name": "parent",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "x",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "y",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "size",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "color",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "label",
          "returns": null,
          "start_line": 27
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 27,
          "start_line": 27
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/label%230",
        "identity": "label#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/line%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "line",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 26,
          "exported": false,
          "identity": "line#0",
          "kind": "FunctionDeclaration",
          "name": "line",
          "parameters": [
            {
              "default": null,
              "name": "parent",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "a",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "b",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "color",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": ".5",
              "name": "opacity",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "line",
          "returns": null,
          "start_line": 26
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 26,
          "start_line": 26
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/line%230",
        "identity": "line#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/message%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "message",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 17,
          "exported": false,
          "identity": "message#0",
          "kind": "FunctionDeclaration",
          "name": "message",
          "parameters": [
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": "false",
              "name": "success",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "message",
          "returns": null,
          "start_line": 17
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 17,
          "start_line": 17
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/message%230",
        "identity": "message#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/node%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "node",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 15,
          "exported": false,
          "identity": "node#0",
          "kind": "FunctionDeclaration",
          "name": "node",
          "parameters": [
            {
              "default": null,
              "name": "tag",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "cls",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "node",
          "returns": null,
          "start_line": 15
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 15,
          "start_line": 15
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/node%230",
        "identity": "node#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/node.n%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "node.n",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 15,
          "exported": false,
          "identity": "node.n#0",
          "kind": "VariableDeclaration",
          "name": "n",
          "parameters": [],
          "qualified_name": "node.n",
          "returns": null,
          "start_line": 15
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 15,
          "start_line": 15
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/node.n%230",
        "identity": "node.n#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/perform%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "perform",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 20,
          "exported": false,
          "identity": "perform#0",
          "kind": "FunctionDeclaration",
          "name": "perform",
          "parameters": [
            {
              "default": null,
              "name": "fn",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "perform",
          "returns": null,
          "start_line": 20
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 20,
          "start_line": 20
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/perform%230",
        "identity": "perform#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/perform.e%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "perform.e",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 20,
          "exported": false,
          "identity": "perform.e#0",
          "kind": "VariableDeclaration",
          "name": "e",
          "parameters": [],
          "qualified_name": "perform.e",
          "returns": null,
          "start_line": 20
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 20,
          "start_line": 20
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/perform.e%230",
        "identity": "perform.e#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/render%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "render",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 47,
          "exported": false,
          "identity": "render#0",
          "kind": "FunctionDeclaration",
          "name": "render",
          "parameters": [],
          "qualified_name": "render",
          "returns": null,
          "start_line": 47
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 47,
          "start_line": 47
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/render%230",
        "identity": "render#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderBreadcrumbs",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 43,
          "exported": false,
          "identity": "renderBreadcrumbs#0",
          "kind": "FunctionDeclaration",
          "name": "renderBreadcrumbs",
          "parameters": [],
          "qualified_name": "renderBreadcrumbs",
          "returns": null,
          "start_line": 43
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 43,
          "start_line": 43
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs%230",
        "identity": "renderBreadcrumbs#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs.b%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderBreadcrumbs.b",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 43,
          "exported": false,
          "identity": "renderBreadcrumbs.b#0",
          "kind": "VariableDeclaration",
          "name": "b",
          "parameters": [],
          "qualified_name": "renderBreadcrumbs.b",
          "returns": null,
          "start_line": 43
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 43,
          "start_line": 43
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs.b%230",
        "identity": "renderBreadcrumbs.b#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs.chain%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderBreadcrumbs.chain",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 43,
          "exported": false,
          "identity": "renderBreadcrumbs.chain#0",
          "kind": "VariableDeclaration",
          "name": "chain",
          "parameters": [],
          "qualified_name": "renderBreadcrumbs.chain",
          "returns": null,
          "start_line": 43
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 43,
          "start_line": 43
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs.chain%230",
        "identity": "renderBreadcrumbs.chain#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs.f%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderBreadcrumbs.f",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 43,
          "exported": false,
          "identity": "renderBreadcrumbs.f#0",
          "kind": "VariableDeclaration",
          "name": "f",
          "parameters": [],
          "qualified_name": "renderBreadcrumbs.f",
          "returns": null,
          "start_line": 43
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 43,
          "start_line": 43
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs.f%230",
        "identity": "renderBreadcrumbs.f#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs.n%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderBreadcrumbs.n",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 43,
          "exported": false,
          "identity": "renderBreadcrumbs.n#0",
          "kind": "VariableDeclaration",
          "name": "n",
          "parameters": [],
          "qualified_name": "renderBreadcrumbs.n",
          "returns": null,
          "start_line": 43
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 43,
          "start_line": 43
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderBreadcrumbs.n%230",
        "identity": "renderBreadcrumbs.n#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderCircleControls",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 44,
          "exported": false,
          "identity": "renderCircleControls#0",
          "kind": "FunctionDeclaration",
          "name": "renderCircleControls",
          "parameters": [],
          "qualified_name": "renderCircleControls",
          "returns": null,
          "start_line": 44
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 44,
          "start_line": 44
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls%230",
        "identity": "renderCircleControls#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.b%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderCircleControls.b",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 44,
          "exported": false,
          "identity": "renderCircleControls.b#0",
          "kind": "VariableDeclaration",
          "name": "b",
          "parameters": [],
          "qualified_name": "renderCircleControls.b",
          "returns": null,
          "start_line": 44
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 44,
          "start_line": 44
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.b%230",
        "identity": "renderCircleControls.b#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.close%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderCircleControls.close",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 44,
          "exported": false,
          "identity": "renderCircleControls.close#0",
          "kind": "VariableDeclaration",
          "name": "close",
          "parameters": [],
          "qualified_name": "renderCircleControls.close",
          "returns": null,
          "start_line": 44
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 44,
          "start_line": 44
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.close%230",
        "identity": "renderCircleControls.close#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.closed%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderCircleControls.closed",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 44,
          "exported": false,
          "identity": "renderCircleControls.closed#0",
          "kind": "VariableDeclaration",
          "name": "closed",
          "parameters": [],
          "qualified_name": "renderCircleControls.closed",
          "returns": null,
          "start_line": 44
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 44,
          "start_line": 44
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.closed%230",
        "identity": "renderCircleControls.closed#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.host%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderCircleControls.host",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 44,
          "exported": false,
          "identity": "renderCircleControls.host#0",
          "kind": "VariableDeclaration",
          "name": "host",
          "parameters": [],
          "qualified_name": "renderCircleControls.host",
          "returns": null,
          "start_line": 44
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 44,
          "start_line": 44
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.host%230",
        "identity": "renderCircleControls.host#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.wrap%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderCircleControls.wrap",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 44,
          "exported": false,
          "identity": "renderCircleControls.wrap#0",
          "kind": "VariableDeclaration",
          "name": "wrap",
          "parameters": [],
          "qualified_name": "renderCircleControls.wrap",
          "returns": null,
          "start_line": 44
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 44,
          "start_line": 44
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderCircleControls.wrap%230",
        "identity": "renderCircleControls.wrap#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails#0",
          "kind": "FunctionDeclaration",
          "name": "renderDetails",
          "parameters": [],
          "qualified_name": "renderDetails",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails%230",
        "identity": "renderDetails#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.article%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.article",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.article#0",
          "kind": "VariableDeclaration",
          "name": "article",
          "parameters": [],
          "qualified_name": "renderDetails.article",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.article%230",
        "identity": "renderDetails.article#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.b%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.b",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.b#0",
          "kind": "VariableDeclaration",
          "name": "b",
          "parameters": [],
          "qualified_name": "renderDetails.b",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.b%230",
        "identity": "renderDetails.b#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.b%231/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.b",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.b#1",
          "kind": "VariableDeclaration",
          "name": "b",
          "parameters": [],
          "qualified_name": "renderDetails.b",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.b%231",
        "identity": "renderDetails.b#1",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.c%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.c",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.c#0",
          "kind": "VariableDeclaration",
          "name": "c",
          "parameters": [],
          "qualified_name": "renderDetails.c",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.c%230",
        "identity": "renderDetails.c#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.child%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.child",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.child#0",
          "kind": "VariableDeclaration",
          "name": "child",
          "parameters": [],
          "qualified_name": "renderDetails.child",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.child%230",
        "identity": "renderDetails.child#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.children%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.children",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.children#0",
          "kind": "VariableDeclaration",
          "name": "children",
          "parameters": [],
          "qualified_name": "renderDetails.children",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.children%230",
        "identity": "renderDetails.children#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.defs%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.defs",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.defs#0",
          "kind": "VariableDeclaration",
          "name": "defs",
          "parameters": [],
          "qualified_name": "renderDetails.defs",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.defs%230",
        "identity": "renderDetails.defs#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.f%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.f",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.f#0",
          "kind": "VariableDeclaration",
          "name": "f",
          "parameters": [],
          "qualified_name": "renderDetails.f",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.f%230",
        "identity": "renderDetails.f#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.geo%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.geo",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.geo#0",
          "kind": "VariableDeclaration",
          "name": "geo",
          "parameters": [],
          "qualified_name": "renderDetails.geo",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.geo%230",
        "identity": "renderDetails.geo#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.ids%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.ids",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.ids#0",
          "kind": "VariableDeclaration",
          "name": "ids",
          "parameters": [],
          "qualified_name": "renderDetails.ids",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.ids%230",
        "identity": "renderDetails.ids#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.w%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderDetails.w",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 45,
          "exported": false,
          "identity": "renderDetails.w#0",
          "kind": "VariableDeclaration",
          "name": "w",
          "parameters": [],
          "qualified_name": "renderDetails.w",
          "returns": null,
          "start_line": 45
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 45,
          "start_line": 45
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderDetails.w%230",
        "identity": "renderDetails.w#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderGeometry%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderGeometry",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 42,
          "exported": false,
          "identity": "renderGeometry#0",
          "kind": "FunctionDeclaration",
          "name": "renderGeometry",
          "parameters": [],
          "qualified_name": "renderGeometry",
          "returns": null,
          "start_line": 42
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 42,
          "start_line": 42
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderGeometry%230",
        "identity": "renderGeometry#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderGeometry.l%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderGeometry.l",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 42,
          "exported": false,
          "identity": "renderGeometry.l#0",
          "kind": "VariableDeclaration",
          "name": "l",
          "parameters": [],
          "qualified_name": "renderGeometry.l",
          "returns": null,
          "start_line": 42
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 42,
          "start_line": 42
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderGeometry.l%230",
        "identity": "renderGeometry.l#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderGeometry.s%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderGeometry.s",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 42,
          "exported": false,
          "identity": "renderGeometry.s#0",
          "kind": "VariableDeclaration",
          "name": "s",
          "parameters": [],
          "qualified_name": "renderGeometry.s",
          "returns": null,
          "start_line": 42
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 42,
          "start_line": 42
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderGeometry.s%230",
        "identity": "renderGeometry.s#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderSource%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderSource",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 46,
          "exported": false,
          "identity": "renderSource#0",
          "kind": "FunctionDeclaration",
          "name": "renderSource",
          "parameters": [],
          "qualified_name": "renderSource",
          "returns": null,
          "start_line": 46
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 46,
          "start_line": 46
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderSource%230",
        "identity": "renderSource#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderSource.f%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderSource.f",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 46,
          "exported": false,
          "identity": "renderSource.f#0",
          "kind": "VariableDeclaration",
          "name": "f",
          "parameters": [],
          "qualified_name": "renderSource.f",
          "returns": null,
          "start_line": 46
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 46,
          "start_line": 46
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderSource.f%230",
        "identity": "renderSource.f#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderSource.points%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderSource.points",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 46,
          "exported": false,
          "identity": "renderSource.points#0",
          "kind": "VariableDeclaration",
          "name": "points",
          "parameters": [],
          "qualified_name": "renderSource.points",
          "returns": null,
          "start_line": 46
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 46,
          "start_line": 46
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderSource.points%230",
        "identity": "renderSource.points#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderSource.unplaced%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "renderSource.unplaced",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 46,
          "exported": false,
          "identity": "renderSource.unplaced#0",
          "kind": "VariableDeclaration",
          "name": "unplaced",
          "parameters": [],
          "qualified_name": "renderSource.unplaced",
          "returns": null,
          "start_line": 46
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 46,
          "start_line": 46
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/renderSource.unplaced%230",
        "identity": "renderSource.unplaced#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/replacement%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "replacement",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 51,
          "exported": false,
          "identity": "replacement#0",
          "kind": "VariableDeclaration",
          "name": "replacement",
          "parameters": [],
          "qualified_name": "replacement",
          "returns": null,
          "start_line": 51
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 51,
          "start_line": 51
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/replacement%230",
        "identity": "replacement#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/save%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "save",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 19,
          "exported": false,
          "identity": "save#0",
          "kind": "FunctionDeclaration",
          "name": "save",
          "parameters": [],
          "qualified_name": "save",
          "returns": null,
          "start_line": 19
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 19,
          "start_line": 19
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/save%230",
        "identity": "save#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/save.e%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "save.e",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 19,
          "exported": false,
          "identity": "save.e#0",
          "kind": "VariableDeclaration",
          "name": "e",
          "parameters": [],
          "qualified_name": "save.e",
          "returns": null,
          "start_line": 19
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 19,
          "start_line": 19
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/save.e%230",
        "identity": "save.e#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/saved%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "saved",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 18,
          "exported": false,
          "identity": "saved#0",
          "kind": "VariableDeclaration",
          "name": "saved",
          "parameters": [],
          "qualified_name": "saved",
          "returns": null,
          "start_line": 18
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 18,
          "start_line": 18
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/saved%230",
        "identity": "saved#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/selectedCircle%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "selectedCircle",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 14,
          "exported": false,
          "identity": "selectedCircle#0",
          "kind": "VariableDeclaration",
          "name": "selectedCircle",
          "parameters": [],
          "qualified_name": "selectedCircle",
          "returns": null,
          "start_line": 14
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 14,
          "start_line": 14
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/selectedCircle%230",
        "identity": "selectedCircle#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/storageAllowed%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "storageAllowed",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 14,
          "exported": false,
          "identity": "storageAllowed#0",
          "kind": "VariableDeclaration",
          "name": "storageAllowed",
          "parameters": [],
          "qualified_name": "storageAllowed",
          "returns": null,
          "start_line": 14
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 14,
          "start_line": 14
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/storageAllowed%230",
        "identity": "storageAllowed#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/svg%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "svg",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 16,
          "exported": false,
          "identity": "svg#0",
          "kind": "FunctionDeclaration",
          "name": "svg",
          "parameters": [
            {
              "default": null,
              "name": "tag",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": "{}",
              "name": "attrs",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "text",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "svg",
          "returns": null,
          "start_line": 16
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 16,
          "start_line": 16
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/svg%230",
        "identity": "svg#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/svg.n%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "svg.n",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 16,
          "exported": false,
          "identity": "svg.n#0",
          "kind": "VariableDeclaration",
          "name": "n",
          "parameters": [],
          "qualified_name": "svg.n",
          "returns": null,
          "start_line": 16
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 16,
          "start_line": 16
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/svg.n%230",
        "identity": "svg.n#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/url%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "url",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 50,
          "exported": false,
          "identity": "url#0",
          "kind": "VariableDeclaration",
          "name": "url",
          "parameters": [],
          "qualified_name": "url",
          "returns": null,
          "start_line": 50
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 50,
          "start_line": 50
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/url%230",
        "identity": "url#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/workspace%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "workspace",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 14,
          "exported": false,
          "identity": "workspace#0",
          "kind": "VariableDeclaration",
          "name": "workspace",
          "parameters": [],
          "qualified_name": "workspace",
          "returns": null,
          "start_line": 14
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 14,
          "start_line": 14
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/workspace%230",
        "identity": "workspace#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/xy%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "xy",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 25,
          "exported": false,
          "identity": "xy#0",
          "kind": "FunctionDeclaration",
          "name": "xy",
          "parameters": [
            {
              "default": null,
              "name": "p",
              "optional": false,
              "rest": false,
              "type": null
            },
            {
              "default": null,
              "name": "r",
              "optional": false,
              "rest": false,
              "type": null
            }
          ],
          "qualified_name": "xy",
          "returns": null,
          "start_line": 25
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 25,
          "start_line": 25
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/xy%230",
        "identity": "xy#0",
        "scope": "symbol"
      }
    },
    {
      "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/zoom%230/fact/declaration",
      "convention": {
        "dialect": "typescript-compiler-jsdoc",
        "namespace": "typescript.source-metadata",
        "version": "5.8.3"
      },
      "extraction": {
        "configuration_sha256": "5083f18dba5c3d9c8876867a49b7340a54c4e12aa2f6f757868b9b5c1fe4328e",
        "implementation_sha256": "715764e2dd9656898c01284c2884abb283d270a0a8c65a4f08c71b74c5830ca6",
        "reader_id": "typescript-compiler",
        "reader_version": "2.0.0",
        "support": "implemented-and-tested"
      },
      "kind": "symbol-declaration",
      "native": {
        "id": "zoom",
        "value": {
          "anonymous": false,
          "decorators": [],
          "end_line": 14,
          "exported": false,
          "identity": "zoom#0",
          "kind": "VariableDeclaration",
          "name": "zoom",
          "parameters": [],
          "qualified_name": "zoom",
          "returns": null,
          "start_line": 14
        }
      },
      "origin": "native",
      "source": {
        "content_sha256": "8f57b9d59ee5f608fc109ec0ce4f63b14a9d746f130771ee7f6d257d7774109f",
        "file": "web/app.js",
        "location": {
          "end_line": 14,
          "start_line": 14
        },
        "repository": "The-Interdependency/hyperspace-construct",
        "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c"
      },
      "standing": "syntactically-observed",
      "subject": {
        "address": "msdmd://The-Interdependency%2Fhyperspace-construct@snapshot%3A90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c/web/app.js#subject/symbol/zoom%230",
        "identity": "zoom#0",
        "scope": "symbol"
      }
    }
  ]
  ),
  "gaps": [],
  "reader_manifests": [
    {
      "convention": "python.source-metadata",
      "dependencies": [
        "python-stdlib:ast",
        "python-stdlib:tokenize",
        "docstring-parser==0.18.0"
      ],
      "detection": [
        ".py",
        ".pyi",
        ".pyw"
      ],
      "entry_point": "msdmd.readers:_read_python",
      "execution_policy": "parse only; never import or evaluate",
      "feature_subset": [
        "qualified symbols and signatures",
        "AST/token comment attachment shared with module_projection",
        "ReST/Google/NumPy docstring fields",
        "lexically scoped imports",
        "literal __all__"
      ],
      "known_limitations": [
        "runtime effects and dynamic imports/exports are not executed"
      ],
      "reader_id": "python-ast",
      "scope_attachment": "module and qualified symbol",
      "specification": "https://docs.python.org/3/reference/",
      "support": "implemented-and-tested",
      "supported_versions": [
        "Python 3 syntax accepted by the running ast parser"
      ],
      "unknown_field_policy": "preserve source expression or emit dynamic-unresolved diagnostic",
      "version": "2.0.0"
    },
    {
      "convention": "msdmd.ratios-line",
      "dependencies": [
        "msdmd.parsers.universal"
      ],
      "detection": [
        "supported line-comment source containing ratios:"
      ],
      "entry_point": "msdmd.readers:_read_ratios",
      "execution_policy": "text parse only; never run ratio computers",
      "feature_subset": [
        "opening/closing placement",
        "named ratio/value preservation"
      ],
      "reader_id": "msdmd-ratios",
      "scope_attachment": "file boundary occurrence",
      "specification": "The-Interdependency/skill-lib ratios/SKILL.md",
      "support": "implemented-and-tested",
      "supported_versions": [
        "named ratios line v1"
      ],
      "unknown_field_policy": "preserve hmmm as an explicit value",
      "version": "1.0.0"
    },
    {
      "convention": "json.document",
      "dependencies": [
        "python-stdlib:json"
      ],
      "detection": [
        ".json"
      ],
      "entry_point": "msdmd.readers:_read_json",
      "execution_policy": "parse only; no reference resolution",
      "feature_subset": [
        "complete typed document tree",
        "package.json dependency classes"
      ],
      "reader_id": "json-stdlib",
      "scope_attachment": "document and JSON Pointer",
      "specification": "RFC 8259",
      "support": "implemented-and-tested",
      "supported_versions": [
        "RFC 8259 JSON"
      ],
      "unknown_field_policy": "preserve in typed document tree",
      "version": "1.0.0"
    },
    {
      "convention": "toml.document",
      "dependencies": [
        "python-stdlib:tomllib"
      ],
      "detection": [
        ".toml"
      ],
      "entry_point": "msdmd.readers:_read_toml",
      "execution_policy": "parse only; never invoke build backends",
      "feature_subset": [
        "complete typed document tree",
        "pyproject project/build dependency classes"
      ],
      "reader_id": "toml-stdlib",
      "scope_attachment": "document and TOML key path",
      "specification": "TOML 1.0.0 and Python packaging metadata specifications",
      "support": "implemented-and-tested",
      "supported_versions": [
        "TOML accepted by the running tomllib parser"
      ],
      "unknown_field_policy": "preserve in typed document tree",
      "version": "1.0.0"
    },
    {
      "convention": "markdown.yaml-frontmatter",
      "dependencies": [
        "PyYAML==6.0.3"
      ],
      "detection": [
        ".md",
        ".mdx"
      ],
      "entry_point": "msdmd.readers:_read_markdown",
      "execution_policy": "text parse only; never execute MDX",
      "feature_subset": [
        "nested frontmatter and typed values",
        "safe acyclic aliases",
        "multiline scalars"
      ],
      "reader_id": "markdown-frontmatter",
      "scope_attachment": "document",
      "specification": "https://yaml.org/spec/1.2.2/",
      "support": "implemented-and-tested",
      "supported_versions": [
        "YAML 1.2 core scalar subset with typed scalar-key preservation"
      ],
      "unknown_field_policy": "preserve typed tree; reject duplicate keys, custom tags, cyclic aliases and merge dialects",
      "version": "2.0.0"
    },
    {
      "convention": "yaml.core",
      "dependencies": [
        "PyYAML==6.0.3"
      ],
      "detection": [
        ".yml",
        ".yaml"
      ],
      "entry_point": "msdmd.readers:_read_yaml",
      "execution_policy": "text parse only; no tags, templates, actions, or includes",
      "feature_subset": [
        "typed nested mappings/sequences",
        "flow syntax",
        "acyclic aliases",
        "multiline scalars"
      ],
      "known_limitations": [
        "custom tags, merge keys and cyclic aliases rejected; keys retain lexical strings"
      ],
      "reader_id": "yaml-core",
      "scope_attachment": "document and structural path",
      "specification": "https://yaml.org/spec/1.2.2/",
      "support": "implemented-and-tested",
      "supported_versions": [
        "YAML 1.2 core with typed scalar-key preservation"
      ],
      "unknown_field_policy": "diagnose unsupported syntax; preserve raw source by digest",
      "version": "2.0.0"
    },
    {
      "convention": "typescript.source-metadata",
      "dependencies": [
        "Node.js",
        "typescript==5.8.3"
      ],
      "detection": [
        ".js",
        ".jsx",
        ".mjs",
        ".cjs",
        ".ts",
        ".tsx",
        ".mts",
        ".cts"
      ],
      "entry_point": "msdmd.readers:_read_typescript",
      "execution_policy": "trusted parser worker only; inspected code never executed",
      "feature_subset": [
        "syntax-tree symbol ownership",
        "multiline signatures",
        "imports and reexports",
        "compiler JSDoc tags with unknown tag text preserved"
      ],
      "known_limitations": [
        "not a TSDoc validator",
        "no type checking, config loading, import resolution or target execution"
      ],
      "reader_id": "typescript-compiler",
      "scope_attachment": "compiler AST module/symbol",
      "specification": "https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html",
      "support": "implemented-and-tested",
      "supported_versions": [
        "TypeScript 5.8.3 parser accepting JS/JSX/TS/TSX/MJS/MTS/CTS/CJS"
      ],
      "unknown_field_policy": "retain raw documentation tags and report parse diagnostics",
      "version": "2.0.0"
    },
    {
      "convention": "github.codeowners",
      "dependencies": [],
      "detection": [
        "CODEOWNERS",
        ".github/CODEOWNERS",
        "docs/CODEOWNERS"
      ],
      "entry_point": "msdmd.readers:_read_codeowners",
      "execution_policy": "text parse only",
      "feature_subset": [
        "ordered pattern and owner extraction"
      ],
      "reader_id": "github-codeowners",
      "scope_attachment": "ordered path rule",
      "specification": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners",
      "support": "implemented-and-tested",
      "supported_versions": [
        "GitHub CODEOWNERS line grammar"
      ],
      "unknown_field_policy": "diagnose malformed rules; do not infer operational ownership",
      "version": "1.0.0"
    },
    {
      "convention": "shell.source-metadata",
      "dependencies": [],
      "detection": [
        ".sh",
        ".bash",
        ".zsh",
        ".fish",
        "extensionless shebang scripts"
      ],
      "entry_point": "msdmd.readers:_read_shell",
      "execution_policy": "text parse only; never source or execute",
      "feature_subset": [
        "shebang",
        "ShellCheck directives"
      ],
      "reader_id": "shell-static",
      "scope_attachment": "file",
      "specification": "POSIX shebang convention and ShellCheck directives",
      "support": "implemented-and-tested",
      "supported_versions": [
        "declaration extraction only"
      ],
      "unknown_field_policy": "preserve directive text",
      "version": "1.0.0"
    },
    {
      "convention": "systemd.unit",
      "dependencies": [],
      "detection": [
        ".service",
        ".socket",
        ".timer",
        ".path",
        ".target"
      ],
      "entry_point": "msdmd.readers:_read_systemd",
      "execution_policy": "text parse only; never invoke systemd",
      "feature_subset": [
        "ordered sections",
        "repeated directives",
        "continuation lines"
      ],
      "reader_id": "systemd-unit",
      "scope_attachment": "unit section and directive occurrence",
      "specification": "https://www.freedesktop.org/software/systemd/man/latest/systemd.syntax.html",
      "support": "implemented-and-tested",
      "supported_versions": [
        "section/key/value declaration extraction"
      ],
      "unknown_field_policy": "preserve key/value and order without interpreting runtime effect",
      "version": "1.0.0"
    },
    {
      "convention": "git.ignore",
      "dependencies": [],
      "detection": [
        ".gitignore"
      ],
      "entry_point": "msdmd.readers:_read_gitignore",
      "execution_policy": "text parse only; never invoke Git matching",
      "feature_subset": [
        "pattern order",
        "negation",
        "anchoring",
        "directory-only flag"
      ],
      "reader_id": "gitignore-lines",
      "scope_attachment": "repository path rule",
      "specification": "https://git-scm.com/docs/gitignore",
      "support": "implemented-and-tested",
      "supported_versions": [
        "ordered pattern declarations"
      ],
      "unknown_field_policy": "preserve pattern text without evaluating matches",
      "version": "1.0.0"
    },
    {
      "convention": "python.requirements-file",
      "dependencies": [],
      "detection": [
        "requirements*.txt",
        "constraints*.txt"
      ],
      "entry_point": "msdmd.readers:_read_requirements",
      "execution_policy": "text parse only; never install or resolve packages",
      "feature_subset": [
        "requirement text",
        "package name",
        "options",
        "ordered source lines"
      ],
      "known_limitations": [
        "does not resolve includes, environment markers, URLs, or indexes"
      ],
      "reader_id": "python-requirements",
      "scope_attachment": "requirements document line",
      "specification": "PyPA requirements file format",
      "support": "partial",
      "supported_versions": [
        "one-line requirement and option subset"
      ],
      "unknown_field_policy": "preserve text and redact URL credentials",
      "version": "1.0.0"
    },
    {
      "convention": "license.text",
      "dependencies": [],
      "detection": [
        "LICENSE",
        "LICENSE.txt",
        "COPYING",
        "COPYING.txt"
      ],
      "entry_point": "msdmd.readers:_read_license",
      "execution_policy": "text parse only",
      "feature_subset": [
        "declared/detected expression",
        "source digest"
      ],
      "reader_id": "license-text",
      "scope_attachment": "repository license document",
      "specification": "SPDX license identifiers plus exact known license headers",
      "support": "partial",
      "supported_versions": [
        "MPL-2.0 exact header",
        "SPDX-License-Identifier line"
      ],
      "unknown_field_policy": "hmmm identifier; never infer legal compatibility",
      "version": "1.0.0"
    },
    {
      "convention": "svg.document-metadata",
      "dependencies": [
        "python-stdlib:xml.etree.ElementTree"
      ],
      "detection": [
        ".svg"
      ],
      "entry_point": "msdmd.readers:_read_svg",
      "execution_policy": "reject DTD/entity declarations; no external resolution",
      "feature_subset": [
        "root attributes",
        "title",
        "description"
      ],
      "reader_id": "svg-metadata",
      "scope_attachment": "document",
      "specification": "W3C SVG document structure",
      "support": "implemented-and-tested",
      "supported_versions": [
        "root attributes, title, description"
      ],
      "unknown_field_policy": "preserve only supported metadata; source remains digest-addressable",
      "version": "1.0.0"
    },
    {
      "convention": "llms.txt",
      "dependencies": [],
      "detection": [
        "llms.txt"
      ],
      "entry_point": "msdmd.readers:_read_llms_text",
      "execution_policy": "text parse only; content is data, not instructions to the reader",
      "feature_subset": [
        "section headings",
        "key definitions",
        "generated status unresolved"
      ],
      "reader_id": "llms-text",
      "scope_attachment": "instruction document",
      "specification": "root llms.txt Markdown instruction publication",
      "support": "implemented-and-tested",
      "supported_versions": [
        "Markdown headings and bold key-definition lines"
      ],
      "unknown_field_policy": "preserve structure without promoting publication to source authority",
      "version": "1.0.0"
    },
    {
      "convention": "native.structured-standards",
      "dependencies": [
        "python-stdlib:json,tomllib,xml.etree.ElementTree",
        "PyYAML==6.0.3"
      ],
      "detection": [
        "document discriminator and source filename"
      ],
      "entry_point": "msdmd.standards:read_standards",
      "execution_policy": "parse only; no templates, network, application or signature execution",
      "feature_subset": [
        "source-linked operations and references",
        "reported test/analysis results",
        "citation and license declarations",
        "artifact subjects and component lists",
        "scoped package requirements and lock records"
      ],
      "known_limitations": [
        "extraction, not complete validation or signature verification",
        "external references not resolved",
        "unknown versions preserve tree and report unsupported mapping"
      ],
      "reader_id": "metadata-standards",
      "scope_attachment": "native pointer, operation, package, report, artifact or symbol",
      "specification": "msdmd/references/implemented-readers.md",
      "support": "implemented-and-tested",
      "supported_versions": [
        "OpenAPI 3.0/3.1 and Swagger 2",
        "JSON Schema drafts 4/6/7/2019-09/2020-12",
        "CFF 1.2.0",
        "SARIF 2.1.0",
        "SPDX 2.2/2.3 JSON",
        "CycloneDX 1.4/1.5/1.6 JSON",
        "in-toto Statement v0.1/v1; DSSE payload",
        "npm lockfile v2/v3",
        "Cargo/Poetry/uv TOML metadata",
        "REUSE TOML",
        "JUnit/Doxygen/.NET XML dialects"
      ],
      "unknown_field_policy": "typed source tree retained; version mismatches diagnosed",
      "version": "1.0.0"
    },
    {
      "convention": "native.source-metadata",
      "dependencies": [
        "msdmd/requirements.txt"
      ],
      "detection": [
        ".rs",
        ".java",
        ".c",
        ".cc",
        ".cpp",
        ".cxx",
        ".hpp",
        ".hxx",
        ".h (ambiguous)"
      ],
      "entry_point": "msdmd.grammar_code:read_grammar",
      "execution_policy": "parse only; no compiler, macro expansion or annotation processing",
      "feature_subset": [
        "named declarations",
        "Rustdoc/Javadoc/Doxygen raw docs and repeated tags",
        "imports",
        "attributes",
        "SPDX headers"
      ],
      "reader_id": "native-grammars",
      "scope_attachment": "lexical symbols and adjacent documentation",
      "specification": "pinned tree-sitter language grammars",
      "support": "partial",
      "supported_versions": [
        "Rust grammar 0.24.2",
        "Java grammar 0.23.5",
        "C grammar 0.24.2",
        "C++ grammar 0.23.4"
      ],
      "unknown_field_policy": "preserve raw documentation and syntax; diagnose macro/conditional context",
      "version": "1.0.0"
    },
    {
      "convention": "go.source-metadata",
      "dependencies": [
        "tree-sitter==0.25.2",
        "tree-sitter-go==0.25.0"
      ],
      "detection": [
        ".go"
      ],
      "entry_point": "msdmd.go_code:read_go",
      "execution_policy": "installed grammar only; never compile, import or generate target code",
      "feature_subset": [
        "qualified declarations and receiver methods",
        "struct tag literals",
        "native comment attachment",
        "import literals",
        "inert compiler/build/generation directives",
        "SPDX headers"
      ],
      "known_limitations": [
        "Go 1.26 new(expression) forms are not fully supported by this grammar",
        "no build selection, type checking, import resolution, tag interpretation or target execution"
      ],
      "reader_id": "go-tree-sitter",
      "scope_attachment": "package, lexical symbol, declaration group or module",
      "specification": "https://go.dev/doc/comment",
      "support": "partial",
      "supported_versions": [
        "Go syntax accepted by tree-sitter-go 0.25.0"
      ],
      "unknown_field_policy": "preserve raw source spans; grammar errors invalidate required coverage",
      "version": "1.0.0"
    },
    {
      "convention": "go.module-file",
      "dependencies": [
        "python-stdlib"
      ],
      "detection": [
        "go.mod",
        "go.work",
        "go.sum"
      ],
      "entry_point": "msdmd.go_modules:read_go_modules",
      "execution_policy": "text parse only; never invoke go or network",
      "feature_subset": [
        "module identity",
        "direct/indirect requirements",
        "replacement and exclusion declarations",
        "workspace paths",
        "quoted tokens",
        "inert directives",
        "recorded checksums"
      ],
      "known_limitations": [
        "no module path/version validation, resolution, downloads, checksum verification or multiline string tokens"
      ],
      "reader_id": "go-module-files",
      "scope_attachment": "owning package/workspace file",
      "specification": "https://go.dev/ref/mod",
      "support": "partial",
      "supported_versions": [
        "line-based module/workspace directives; h1 checksum rows"
      ],
      "unknown_field_policy": "retain raw tokens and comments; unknown directives remain unsupported",
      "version": "1.0.0"
    }
  ],
  "reader_runs": [
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "python-ast",
      "reader_version": "2.0.0",
      "status": "not-applicable",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 6,
      "files_matched": 1,
      "reader_id": "msdmd-ratios",
      "reader_version": "1.0.0",
      "status": "applied",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 3,
      "files_matched": 3,
      "reader_id": "json-stdlib",
      "reader_version": "1.0.0",
      "status": "applied",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "toml-stdlib",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 3,
      "reader_id": "markdown-frontmatter",
      "reader_version": "2.0.0",
      "status": "applied",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "yaml-core",
      "reader_version": "2.0.0",
      "status": "not-applicable",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 433,
      "files_matched": 3,
      "reader_id": "typescript-compiler",
      "reader_version": "2.0.0",
      "status": "applied",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "github-codeowners",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "shell-static",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "systemd-unit",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 3,
      "files_matched": 1,
      "reader_id": "gitignore-lines",
      "reader_version": "1.0.0",
      "status": "applied",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "python-requirements",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "partial"
    },
    {
      "facts_emitted": 1,
      "files_matched": 1,
      "reader_id": "license-text",
      "reader_version": "1.0.0",
      "status": "applied",
      "support": "partial"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "svg-metadata",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "llms-text",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 3,
      "reader_id": "metadata-standards",
      "reader_version": "1.0.0",
      "status": "applied",
      "support": "implemented-and-tested"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "native-grammars",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "partial"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "go-tree-sitter",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "partial"
    },
    {
      "facts_emitted": 0,
      "files_matched": 0,
      "reader_id": "go-module-files",
      "reader_version": "1.0.0",
      "status": "not-applicable",
      "support": "partial"
    }
  ],
  "repo": "The-Interdependency/hyperspace-construct",
  "requirements": [],
  "schema": "the-interdependency.msdmd-collection",
  "schema_version": "2.0.0",
  "source": {
    "dirty_worktree": "hmmm",
    "exclusion_accounting": "configured-patterns",
    "git_head": "hmmm",
    "repository": "The-Interdependency/hyperspace-construct",
    "revision": "snapshot:90664c5a98c2341ee0e1db7de6a900aada2135d3e6921df84e9f2b54111b9f1c",
    "revision_kind": "content-snapshot",
    "scope": "configured in-scope files; excluded subtrees are reported without traversing",
    "snapshot_complete": true,
    "snapshot_sha256": "4a4c7f2c9f6d78ee8e1f15558190efe539e5344b2ce28310dcea34eaf3acbf45"
  }
});
