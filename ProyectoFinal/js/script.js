async function iniciarRealGlass(elemento) {

    console.log(RealGlass);

    const glass = new RealGlass();

    await glass.init();

    await glass.apply(elemento, {
        frosting: 0,
        chromaticAberration: 0,
        glassOpacity: 0,
        lightStrength: 1,
        ior: 1.1,
        borderRadius: 40,
        specularShininess: 20,
        thickness: 0
    });

    console.log("RealGlass activo");
}