## Rotas (React Navigation) — Guia Rápido e Detalhado

Este documento explica, “a nível de código”, como funciona a configuração de rotas usando React Navigation no arquivo `src/routes/index.tsx`.

### Visão geral

- **`NavigationContainer`**: provedor que guarda o estado de navegação da app (rota ativa, histórico, deep linking). Ele precisa envolver o(s) seu(s) navegador(es).
- **`createStackNavigator`**: função que cria um “Stack Navigator” (pilha de telas) e retorna um objeto com dois componentes React:
  - **`Stack.Navigator`**: gerencia a pilha (qual tela está ativa, headers, gestos, transições).
  - **`Stack.Screen`**: registra uma rota/tela dentro do `Navigator`.
- **Lista de parâmetros (`ParamList`) com TypeScript**: descreve, por rota, quais parâmetros (se existirem) são aceitos. Com isso, o TypeScript impede navegações erradas.

### Estrutura atual (simplificada)

```tsx
// src/routes/index.tsx (trecho simplificado)
import { Login } from "@/screens/Login";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

type PublicStackParamList = {
  Login: undefined;
  // Register: undefined; // Exemplo de como adicionar outra rota
};

const NavigationRoutes = () => {
  const PublicStack = createStackNavigator<PublicStackParamList>();

  return (
    <NavigationContainer>
      <PublicStack.Navigator>
        <PublicStack.Screen name="Login" component={Login} />
      </PublicStack.Navigator>
    </NavigationContainer>
  );
};
```

### O papel de cada parte

- **`NavigationContainer`**
  - Deve envolver o navegador raiz da aplicação.
  - Sem ele, o React Navigation não consegue manter o estado de navegação.

- **`createStackNavigator<PublicStackParamList>()`**
  - Cria um objeto que contém os componentes `PublicStack.Navigator` e `PublicStack.Screen`.
  - O genérico `<PublicStackParamList>` habilita checagem de tipos nas rotas e navegações.

- **`PublicStack.Navigator`**
  - “Contêiner” das telas registradas com `PublicStack.Screen`.
  - Controla animações, headers, gestos de voltar, etc.

- **`PublicStack.Screen`**
  - Registra uma tela (rota) no Stack.
  - `name` é o identificador usado em `navigation.navigate("Login")`.
  - `component={Login}` é o componente que renderiza quando a rota estiver ativa.
  - O Navigator injeta `navigation` e `route` como props no componente de tela.

### Por que usar uma `ParamList` (TypeScript)

```ts
type PublicStackParamList = {
  Login: undefined;        // não aceita parâmetros
  // Register: { inviteId: string } // exemplo aceitando parâmetros
};
```

- O TS garante que, ao navegar para `"Login"`, você não passe parâmetros por engano.
- Se você definir `"Register"` com parâmetros, o TS exige que você os envie corretamente.

### Navegando entre telas (com tipos)
- Coloque o `NavigationContainer` apenas uma vez (no topo da árvore de navegação).
- Sempre mantenha a `ParamList` sincronizada com as `Screen`s registradas.
- Se o TypeScript acusar erro em `navigate`, verifique o nome da rota e os parâmetros exigidos.
- Prefira `useNavigation` tipado (ou `useRoute`) para obter autocompletar e segurança de tipos.

//daqui pra baico sem mudar do q esta a cima
---

### Exemplo prático: usar as rotas tipadas em qualquer arquivo

Você pode importar a tipagem de `@/routes` e usar em qualquer componente. Assim o TS já reconhece suas rotas:

```tsx
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { PublicStackParamList } from "@/routes"; // vem de src/routes/index.tsx

export function MinhaTela() {
  const navigation = useNavigation<StackNavigationProp<PublicStackParamList>>();
  navigation.navigate("Login");
  return null;
}
```

- **O que acontece**: por usar `StackNavigationProp<PublicStackParamList>`, o `navigate` só aceita nomes que existem no seu Stack (`"Login"`, `"Register"`, etc.).
- **Vantagem**: autocomplete e checagem de tipos (evita navegar para rotas que não existem ou com parâmetros errados).

### Cuidado: nomes de rotas duplicados em Stacks diferentes
- Se você criar outro Stack (ex.: `PrivateStackParamList`) e repetir nomes (ex.: `"Login"`), tipar o componente com a `ParamList` errada pode confundir.
- Regra simples: em telas do Stack público, use `StackNavigationProp<PublicStackParamList>`; em telas do Stack privado, use `StackNavigationProp<PrivateStackParamList>`.
- Se possível, evite nomes iguais em Stacks diferentes ou deixe os nomes dos Stacks/ParamLists bem claros (`AuthStackParamList`, `AppStackParamList`).

### O que é `useNavigation<StackNavigationProp<...>>`

- **`useNavigation`**: hook do React Navigation que retorna o objeto de navegação (métodos como `navigate`, `goBack`, etc.).
- **`StackNavigationProp<ParamList, RouteName?>`**: tipo do TypeScript que descreve o formato desse objeto para um Stack específico.
  - `ParamList`: sua lista de rotas (ex.: `PublicStackParamList`).
  - `RouteName` (opcional): restringe o tipo ao contexto de uma rota específica.

Quando você combina os dois, o TypeScript passa a validar nomes de rotas e parâmetros em tempo de compilação e dá autocomplete.

#### Formas de uso

1) Tipagem para todo o Stack (aceita qualquer rota do Stack):
```tsx
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { PublicStackParamList } from "@/routes";

const navigation = useNavigation<StackNavigationProp<PublicStackParamList>>();
navigation.navigate("Login");
```

2) Tipagem específica para uma rota (útil quando a tela pertence a uma rota, e você quer os params daquela rota):
```tsx
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { PublicStackParamList } from "@/routes";

type LoginNav = StackNavigationProp<PublicStackParamList, "Login">;
const navigation = useNavigation<LoginNav>();
```

3) Validação de parâmetros (exemplo hipotético):
```ts
// se em PublicStackParamList você tiver:
// Register: { inviteId: string }
```
```tsx
navigation.navigate("Register", { inviteId: "abc" }); // OK
navigation.navigate("Register", {}); // Erro de TS: param obrigatório ausente
```

Dica: sempre importe os tipos de `@react-navigation/stack` e a sua `ParamList` (ex.: `PublicStackParamList`) do arquivo onde ela é exportada (`@/routes`).



