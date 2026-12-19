StartupEvents.registry("fluid", (e) => {

  [
    { item: "minecraft:apple", color: 0xfdf0ae },
    { item: "orchard:banana", color: 0xfcf7cf },
    { item: "orchard:cherry", color: 0xf61f1f },
    { item: "orchard:dragon_fruit", color: 0xfce1e1 },
    { item: "orchard:orange", color: 0xfc9b0f },
    { item: "orchard:peach", color: 0xfcb7a7 },
    { item: "orchard:plum", color: 0xc94bb8 },
    { item: "orchard:passion_fruit", color: 0xfc6985 },
    { item: "orchard:pawpaw", color: 0xe0f8c4 },
    { item: "orchard:mango", color: 0xe0a70f },
    { item: "orchard:lemon", color: 0xfcde6e },
    { item: "orchard:lychee", color: 0xfce1e1 },
    { item: "orchard:starfruit", color: 0xfcdc8a },
    { item: "society:mossberry", color: 0x398e2d },
    { item: "minecraft:chorus_fruit", color: 0xb58bb5 },
    { item: "minecraft:potato", color: 0xb58bb5 },
    { item: "society:strawberry", color: 0xfc8a7b },
    { item: "society:sparkpod", color: 0xe89fe9 },
    { item: "society:blueberry", color: 0x2d3073 },
    { item: "society:forage_berry", color: 0x9e2f2d },
    { item: "minecraft:melon", color: 0xd3023 },
    { item: "vintagedelight:gearo_berry", color: 0xfcb5fc },
    { item: "windswept:wild_berries", color: 0xe39fc3 },
    { item: "society:ancient_fruit", color: 0x05efe8}
  ].forEach((element) => {
    let name = "society:" + element.item.path + "_juice"
    e.create(name, 'thin')
      .tint(element.color)
      .tag(name)
      .tag("society:juice_fluid")
  });

  e.create("society:dish_soap", "thin")
    .tint(0xcbdbfc)
    .translucent()
    .tag("society:dish_soap");
});
