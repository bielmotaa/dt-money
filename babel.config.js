module.exports = function (api) {
    api.cache(true);
    return {
        presets: [
            ["babel-preset-expo", { jsxImportSource: "nativewind" }],
            "nativewind/babel",
        ],
        "plugins": [
            ["module-resolver", {
                "root": ["."],
                "alias": {
                    "@": "./src"
                }
            }]
        ]
    };
};
// o babel serve para transpilar o código escrito em javascript moderno para
// uma versão mais compatível com os ambientes onde o código será executado.
//No caso do react native, o babel é usado para converter o código JSX e outras ]
//funcionalidades modernas do JavaScript em um formato que o motor JavaScript do dispositivo móvel possa entender.