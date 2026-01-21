function kirpich(a, b, c, depth, height, width) {
    let error = "обьект полезет в коробку", error1 = "обьект не полезет в коробку";
    let fits = ((a <= depth && b <= height && c <= width)
        || (a <= depth && b <= width && c <= height)
        || (a <= height && b <= depth && c <= width)
        || (a <= height && b <= width && c <= depth)
        || (a <= width && b <= depth && c <= height)
        || (a <= width && b <= height && c <= depth)) ? error : error1;
    return fits;
}