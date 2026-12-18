// Real modifier groups and prices from the cafe's ordering system (dailypresscafe.com/order), 2026-12-18.
// A subset is shown in the hero's "make it yours" panel. Ordering itself still happens on their order page.

export type Option = { id: string; label: string; cents: number };
export type Group = { key: string; label: string; mode: 'one' | 'many'; required: boolean; options: Option[] };

export const drinkOptions: Record<string, Group[]> = {
  "strawberry-matcha": [
    {
      "key": "temp",
      "label": "Temperature",
      "mode": "one",
      "required": true,
      "options": [
        {
          "id": "cmun9oxar002wr1oqcceahwdc",
          "label": "Hot",
          "cents": 0
        },
        {
          "id": "cmun9oxdy002yr1oq773fmu56",
          "label": "Iced",
          "cents": 0
        }
      ]
    },
    {
      "key": "milk",
      "label": "Milk",
      "mode": "one",
      "required": true,
      "options": [
        {
          "id": "cmun9ox6x002pr1oqit4v1rox",
          "label": "Whole Milk",
          "cents": 0
        },
        {
          "id": "cmun9ox7v002rr1oqcpymfap0",
          "label": "Oat Milk",
          "cents": 75
        },
        {
          "id": "cmun9ox8t002tr1oqg3lk26wk",
          "label": "Almond Milk",
          "cents": 75
        }
      ]
    },
    {
      "key": "ice",
      "label": "Ice",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmx2hlz9x000dkt08y24uj0q4",
          "label": "Light Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5t0009l506xuoynh7n",
          "label": "Extra Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5o0007l506kauub70w",
          "label": "No Ice",
          "cents": 0
        }
      ]
    },
    {
      "key": "sweet",
      "label": "Sweetness",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmun9owqc001xr1oqxgl96yau",
          "label": "Less Sweet",
          "cents": 0
        },
        {
          "id": "cmun9owra001zr1oqyb5oj9od",
          "label": "Extra Sweet",
          "cents": 50
        },
        {
          "id": "cmun9ows70021r1oqli4h4b1v",
          "label": "No Sweetener",
          "cents": 0
        }
      ]
    },
    {
      "key": "extras",
      "label": "Extras",
      "mode": "many",
      "required": false,
      "options": [
        {
          "id": "cmvcur5gq001djs060ch5mrr1",
          "label": "Extra Shot",
          "cents": 100
        },
        {
          "id": "cmvft1lht0004l906ceesvg0m",
          "label": "Extra Cold Foam",
          "cents": 100
        },
        {
          "id": "cmwlkajfq0002kw07eglsmhop",
          "label": "Extra Matcha 1g",
          "cents": 100
        }
      ]
    }
  ],
  "caramel-macchiato": [
    {
      "key": "temp",
      "label": "Temperature",
      "mode": "one",
      "required": true,
      "options": [
        {
          "id": "cmun9oxar002wr1oqcceahwdc",
          "label": "Hot",
          "cents": 0
        },
        {
          "id": "cmun9oxdy002yr1oq773fmu56",
          "label": "Iced",
          "cents": 0
        }
      ]
    },
    {
      "key": "milk",
      "label": "Milk",
      "mode": "one",
      "required": true,
      "options": [
        {
          "id": "cmun9ox6x002pr1oqit4v1rox",
          "label": "Whole Milk",
          "cents": 0
        },
        {
          "id": "cmun9ox7v002rr1oqcpymfap0",
          "label": "Oat Milk",
          "cents": 75
        },
        {
          "id": "cmun9ox8t002tr1oqg3lk26wk",
          "label": "Almond Milk",
          "cents": 75
        }
      ]
    },
    {
      "key": "ice",
      "label": "Ice",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmx2hlz9x000dkt08y24uj0q4",
          "label": "Light Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5t0009l506xuoynh7n",
          "label": "Extra Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5o0007l506kauub70w",
          "label": "No Ice",
          "cents": 0
        }
      ]
    },
    {
      "key": "sweet",
      "label": "Sweetness",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmun9owqc001xr1oqxgl96yau",
          "label": "Less Sweet",
          "cents": 0
        },
        {
          "id": "cmun9owra001zr1oqyb5oj9od",
          "label": "Extra Sweet",
          "cents": 50
        },
        {
          "id": "cmun9ows70021r1oqli4h4b1v",
          "label": "No Sweetener",
          "cents": 0
        }
      ]
    },
    {
      "key": "extras",
      "label": "Extras",
      "mode": "many",
      "required": false,
      "options": [
        {
          "id": "cmvcur5gq001djs060ch5mrr1",
          "label": "Extra Shot",
          "cents": 100
        }
      ]
    }
  ],
  "ube-latte": [
    {
      "key": "temp",
      "label": "Temperature",
      "mode": "one",
      "required": true,
      "options": [
        {
          "id": "cmun9oxar002wr1oqcceahwdc",
          "label": "Hot",
          "cents": 0
        },
        {
          "id": "cmun9oxdy002yr1oq773fmu56",
          "label": "Iced",
          "cents": 0
        }
      ]
    },
    {
      "key": "milk",
      "label": "Milk",
      "mode": "one",
      "required": true,
      "options": [
        {
          "id": "cmun9ox6x002pr1oqit4v1rox",
          "label": "Whole Milk",
          "cents": 0
        },
        {
          "id": "cmun9ox7v002rr1oqcpymfap0",
          "label": "Oat Milk",
          "cents": 75
        },
        {
          "id": "cmun9ox8t002tr1oqg3lk26wk",
          "label": "Almond Milk",
          "cents": 75
        }
      ]
    },
    {
      "key": "ice",
      "label": "Ice",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmx2hlz9x000dkt08y24uj0q4",
          "label": "Light Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5t0009l506xuoynh7n",
          "label": "Extra Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5o0007l506kauub70w",
          "label": "No Ice",
          "cents": 0
        }
      ]
    },
    {
      "key": "sweet",
      "label": "Sweetness",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmun9owqc001xr1oqxgl96yau",
          "label": "Less Sweet",
          "cents": 0
        },
        {
          "id": "cmun9owra001zr1oqyb5oj9od",
          "label": "Extra Sweet",
          "cents": 50
        },
        {
          "id": "cmun9ows70021r1oqli4h4b1v",
          "label": "No Sweetener",
          "cents": 0
        }
      ]
    },
    {
      "key": "extras",
      "label": "Extras",
      "mode": "many",
      "required": false,
      "options": [
        {
          "id": "cmvcur5gq001djs060ch5mrr1",
          "label": "Extra Shot",
          "cents": 100
        },
        {
          "id": "cmvft1lht0004l906ceesvg0m",
          "label": "Extra Cold Foam",
          "cents": 100
        }
      ]
    }
  ],
  "mango-dragonfruit": [
    {
      "key": "ice",
      "label": "Ice",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmx2hlz9x000dkt08y24uj0q4",
          "label": "Light Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5t0009l506xuoynh7n",
          "label": "Extra Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5o0007l506kauub70w",
          "label": "No Ice",
          "cents": 0
        }
      ]
    },
    {
      "key": "sweet",
      "label": "Sweetness",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmun9owqc001xr1oqxgl96yau",
          "label": "Less Sweet",
          "cents": 0
        },
        {
          "id": "cmun9owra001zr1oqyb5oj9od",
          "label": "Extra Sweet",
          "cents": 50
        },
        {
          "id": "cmun9ows70021r1oqli4h4b1v",
          "label": "No Sweetener",
          "cents": 0
        }
      ]
    },
    {
      "key": "extras",
      "label": "Extras",
      "mode": "many",
      "required": false,
      "options": [
        {
          "id": "cmun9ox1b002er1oq8b4yvt77",
          "label": "Electrolytes",
          "cents": 100
        },
        {
          "id": "cmun9ox29002gr1oq9ifbe453",
          "label": "Vitamin C",
          "cents": 100
        },
        {
          "id": "cmun9owvz0028r1oq59r0qfhw",
          "label": "Collagen",
          "cents": 100
        },
        {
          "id": "cmun9ox0c002cr1oqoo9j6h6u",
          "label": "L-Theanine",
          "cents": 100
        }
      ]
    }
  ],
  "peach-sunrise": [
    {
      "key": "ice",
      "label": "Ice",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmx2hlz9x000dkt08y24uj0q4",
          "label": "Light Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5t0009l506xuoynh7n",
          "label": "Extra Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5o0007l506kauub70w",
          "label": "No Ice",
          "cents": 0
        }
      ]
    },
    {
      "key": "sweet",
      "label": "Sweetness",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmun9owqc001xr1oqxgl96yau",
          "label": "Less Sweet",
          "cents": 0
        },
        {
          "id": "cmun9owra001zr1oqyb5oj9od",
          "label": "Extra Sweet",
          "cents": 50
        },
        {
          "id": "cmun9ows70021r1oqli4h4b1v",
          "label": "No Sweetener",
          "cents": 0
        }
      ]
    },
    {
      "key": "extras",
      "label": "Extras",
      "mode": "many",
      "required": false,
      "options": [
        {
          "id": "cmun9ox1b002er1oq8b4yvt77",
          "label": "Electrolytes",
          "cents": 100
        },
        {
          "id": "cmun9ox29002gr1oq9ifbe453",
          "label": "Vitamin C",
          "cents": 100
        },
        {
          "id": "cmun9owvz0028r1oq59r0qfhw",
          "label": "Collagen",
          "cents": 100
        },
        {
          "id": "cmun9ox0c002cr1oqoo9j6h6u",
          "label": "L-Theanine",
          "cents": 100
        }
      ]
    }
  ],
  "banana-bread-latte": [
    {
      "key": "temp",
      "label": "Temperature",
      "mode": "one",
      "required": true,
      "options": [
        {
          "id": "cmun9oxar002wr1oqcceahwdc",
          "label": "Hot",
          "cents": 0
        },
        {
          "id": "cmun9oxdy002yr1oq773fmu56",
          "label": "Iced",
          "cents": 0
        }
      ]
    },
    {
      "key": "milk",
      "label": "Milk",
      "mode": "one",
      "required": true,
      "options": [
        {
          "id": "cmun9ox6x002pr1oqit4v1rox",
          "label": "Whole Milk",
          "cents": 0
        },
        {
          "id": "cmun9ox7v002rr1oqcpymfap0",
          "label": "Oat Milk",
          "cents": 75
        },
        {
          "id": "cmun9ox8t002tr1oqg3lk26wk",
          "label": "Almond Milk",
          "cents": 75
        }
      ]
    },
    {
      "key": "ice",
      "label": "Ice",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmx2hlz9x000dkt08y24uj0q4",
          "label": "Light Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5t0009l506xuoynh7n",
          "label": "Extra Ice",
          "cents": 0
        },
        {
          "id": "cmvee0e5o0007l506kauub70w",
          "label": "No Ice",
          "cents": 0
        }
      ]
    },
    {
      "key": "sweet",
      "label": "Sweetness",
      "mode": "one",
      "required": false,
      "options": [
        {
          "id": "regular",
          "label": "Regular",
          "cents": 0
        },
        {
          "id": "cmun9owqc001xr1oqxgl96yau",
          "label": "Less Sweet",
          "cents": 0
        },
        {
          "id": "cmun9owra001zr1oqyb5oj9od",
          "label": "Extra Sweet",
          "cents": 50
        },
        {
          "id": "cmun9ows70021r1oqli4h4b1v",
          "label": "No Sweetener",
          "cents": 0
        }
      ]
    },
    {
      "key": "extras",
      "label": "Extras",
      "mode": "many",
      "required": false,
      "options": [
        {
          "id": "cmvcur5gq001djs060ch5mrr1",
          "label": "Extra Shot",
          "cents": 100
        },
        {
          "id": "cmvft1lht0004l906ceesvg0m",
          "label": "Extra Cold Foam",
          "cents": 100
        }
      ]
    }
  ]
};
