import { createGlobalStyle } from 'styled-components'

const cores = {
  cinza: '#333',
  preto: '#111',
  branco: '#EEEEEE',
  verde: '#10AC84'
}

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Roboto', sans-serif;
  }

  body {
    background-color: ${cores.preto};
    color: ${cores.branco};
  }
`

export default GlobalStyle
