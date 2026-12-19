ItemEvents.modifyTooltips((tooltip) => {
    tooltip.add("#society:spring_fish", Text.translatable("desc.sereneseasons.spring").green())
    tooltip.add("#society:summer_fish", Text.translatable("desc.sereneseasons.summer").yellow())
    tooltip.add("#society:autumn_fish", Text.translatable("desc.sereneseasons.autumn").gold())
    tooltip.add("#society:winter_fish", Text.translatable("desc.sereneseasons.winter").aqua())
    tooltip.add('#starcatcher:legendary_fishes', Text.translatable("tooltip.society.legendary_fish").gold())
    tooltip.add("#society:underground_fish", Text.translatable("tooltip.society.underground_fish").gray())
    tooltip.add("#society:unimplemented_fish", Text.translatable("Not yet implemented!").red());

    ['starcatcher:driftfin', 'starcatcher:pale_carp', 'starcatcher:coggill', 'starcatcher:valve', 'starcatcher:mechanical_brass_snail', 'starcatcher:mechanical_snail', 'starcatcher:pipehead'].forEach((fish) => {
        tooltip.add(fish, Text.translatable("desc.sereneseasons.spring").green())
        tooltip.add(fish, Text.translatable("desc.sereneseasons.summer").yellow())
        tooltip.add(fish, Text.translatable("desc.sereneseasons.autumn").gold())
        tooltip.add(fish, Text.translatable("desc.sereneseasons.winter").aqua())
    });
});
