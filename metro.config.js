const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname)

module.exports = withNativeWind(config, { input: './src/styles/global.css' })

// esse arquivo é usado para configurar o Metro bundler, que é o empacotador padrão usado pelo React Native. ou seja,
// ele define como os arquivos do projeto serão processados e empacotados para serem executados em um dispositivo móvel.
// no caso do twailwindcss, esse arquivo é necessário para garantir que as classes do tailwind
// sejam corretamente interpretadas e aplicadas no ambiente do react native.