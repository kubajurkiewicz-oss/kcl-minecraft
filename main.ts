// Komendy na czacie: balwan 5 | rodzina | zaprzeg 3
let start: Position = null
let g = 0
let brzuchY = 0
let glowaY = 0
let odl = 0
let kolor = 0
let k = 0
// x = przesunięcie w bok, r = promień brzucha
function balwan (x: number, r: number) {
    g = r - 1
    brzuchY = r - 1
    glowaY = brzuchY + r + g - 1
    odl = 2 * r + 2
    k = Math.max(1, g - 2)
    kolor = [RED_WOOL, BLUE_WOOL, LIME_WOOL, PURPLE_WOOL][randint(0, 3)]
    // kule
    shapes.sphere(SNOW, positions.add(start, pos(x, brzuchY, odl)), r, ShapeOperation.Replace)
    shapes.sphere(SNOW, positions.add(start, pos(x, glowaY, odl)), g, ShapeOperation.Replace)
    // nos i guziki
    blocks.fill(ORANGE_CONCRETE, positions.add(start, pos(x, glowaY, odl - g)), positions.add(start, pos(x, glowaY, odl - 2 * g + 1)), FillOperation.Replace)
    blocks.place(COAL_BLOCK, positions.add(start, pos(x, brzuchY, odl - r)))
    blocks.place(COAL_BLOCK, positions.add(start, pos(x, brzuchY + 2, odl - r + 1)))
    // szalik i kapelusz
    shapes.circle(kolor, positions.add(start, pos(x, glowaY - g, odl)), g, Axis.Y, ShapeOperation.Replace)
    shapes.circle(BLACK_WOOL, positions.add(start, pos(x, glowaY + g, odl)), g, Axis.Y, ShapeOperation.Replace)
    blocks.fill(BLACK_WOOL, positions.add(start, pos(x - k, glowaY + g + 1, odl - k)), positions.add(start, pos(x + k, glowaY + g + k + 2, odl + k)), FillOperation.Replace)
    // oko i ręka: raz po lewej (-1), raz po prawej (1)
    for (let bok of [-1, 1]) {
        blocks.place(COAL_BLOCK, positions.add(start, pos(x + bok, glowaY + 1, odl - g + 1)))
        shapes.line(LOG_OAK, positions.add(start, pos(x + bok * r, brzuchY + 1, odl)), positions.add(start, pos(x + bok * (2 * r - 1), brzuchY + r, odl)))
    }
}
// np. "balwan 5"; rozmiar od 3 do 6
player.onChat("balwan", function (rozmiar) {
    start = player.position()
    balwan(0, Math.constrain(rozmiar, 3, 6))
})
player.onChat("rodzina", function () {
    start = player.position()
    for (let i = 0; i <= 2; i++) {
        balwan(18 * i - 18, 3 + i)
    }
})

// z = jak daleko od gracza stoi renifer
function renifer (z: number) {
    blocks.fill(BROWN_TERRACOTTA, positions.add(start, pos(-2, 4, z + 4)), positions.add(start, pos(2, 7, z + 10)), FillOperation.Replace)
    blocks.fill(BROWN_TERRACOTTA, positions.add(start, pos(-2, 8, z)), positions.add(start, pos(2, 12, z + 4)), FillOperation.Replace)
    blocks.place(RED_CONCRETE, positions.add(start, pos(0, 9, z - 1)))
    blocks.place(WHITE_CONCRETE, positions.add(start, pos(0, 7, z + 11)))
    // lewa strona (-1) i prawa strona (1)
    for (let bok of [-1, 1]) {
        blocks.place(COAL_BLOCK, positions.add(start, pos(bok, 11, z)))
        shapes.line(LOG_OAK, positions.add(start, pos(bok, 13, z + 2)), positions.add(start, pos(5 * bok, 17, z + 2)))
        shapes.line(LOG_OAK, positions.add(start, pos(3 * bok, 15, z + 2)), positions.add(start, pos(3 * bok, 18, z + 2)))
        blocks.fill(BROWN_TERRACOTTA, positions.add(start, pos(2 * bok, 0, z + 4)), positions.add(start, pos(2 * bok, 3, z + 4)), FillOperation.Replace)
        blocks.fill(BROWN_TERRACOTTA, positions.add(start, pos(2 * bok, 0, z + 10)), positions.add(start, pos(2 * bok, 3, z + 10)), FillOperation.Replace)
    }
}
// z = gdzie zaczyna się przód sań
function sanie (z: number) {
    // czerwona skrzynia, wycięte wnętrze, przód i oparcie
    blocks.fill(RED_CONCRETE, positions.add(start, pos(-3, 1, z)), positions.add(start, pos(3, 3, z + 10)), FillOperation.Replace)
    blocks.fill(AIR, positions.add(start, pos(-2, 2, z + 1)), positions.add(start, pos(2, 3, z + 9)), FillOperation.Replace)
    blocks.fill(RED_CONCRETE, positions.add(start, pos(-3, 4, z)), positions.add(start, pos(3, 5, z)), FillOperation.Replace)
    blocks.fill(RED_CONCRETE, positions.add(start, pos(-3, 4, z + 10)), positions.add(start, pos(3, 6, z + 10)), FillOperation.Replace)
    // dwa worki: kula, czerwona kokarda, czubek
    for (let i = 0; i <= 1; i++) {
        shapes.sphere(BROWN_WOOL, positions.add(start, pos(0, 5, z + 3 + 4 * i)), 2, ShapeOperation.Replace)
        blocks.place(RED_WOOL, positions.add(start, pos(0, 8, z + 3 + 4 * i)))
        blocks.place(BROWN_WOOL, positions.add(start, pos(0, 9, z + 3 + 4 * i)))
    }
    for (let bok of [-1, 1]) {
        // złota płoza z zagiętym czubkiem i lejce do pierwszego renifera
        blocks.fill(GOLD_BLOCK, positions.add(start, pos(3 * bok, 0, z - 1)), positions.add(start, pos(3 * bok, 0, z + 11)), FillOperation.Replace)
        shapes.line(GOLD_BLOCK, positions.add(start, pos(3 * bok, 1, z - 2)), positions.add(start, pos(3 * bok, 2, z - 3)))
        blocks.fill(BLACK_WOOL, positions.add(start, pos(3 * bok, 5, 7)), positions.add(start, pos(3 * bok, 5, z - 1)), FillOperation.Replace)
        // prezenty w losowych kolorach
        for (let i = 0; i <= 2; i++) {
            blocks.fill([LIME_WOOL, BLUE_WOOL, YELLOW_WOOL, PURPLE_WOOL][randint(0, 3)], positions.add(start, pos(2 * bok, 2, z + 1 + 4 * i)), positions.add(start, pos(2 * bok, 5, z + 1 + 4 * i)), FillOperation.Replace)
        }
    }
}
// np. "zaprzeg 3"; od 1 do 5 reniferów
player.onChat("zaprzeg", function (ile) {
    start = player.position()
    ile = Math.constrain(ile, 1, 5)
    for (let i = 0; i <= ile - 1; i++) {
        renifer(3 + 14 * i)
    }
    sanie(14 * ile + 5)
    // nos pierwszego renifera mruga
    for (let i = 0; i < 10; i++) {
        blocks.place(GLOWSTONE, positions.add(start, pos(0, 9, 2)))
        loops.pause(500)
        blocks.place(RED_CONCRETE, positions.add(start, pos(0, 9, 2)))
        loops.pause(500)
    }
})
