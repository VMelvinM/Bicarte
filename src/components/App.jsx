import Header from './Header.jsx';
import Nav from './Nav.jsx';
import Link from './Link.jsx';
import List from './List.jsx';
import Item from './item.jsx';


function App() {
    return (
    <>
    <Header
    corFundo='bg-black'
    corTexto='text-white'
    espacamento='px-[12.5rem]'
    
    >
      <Nav 
      altura='h-[6rem]'
      modeloCaixa='flex'
      justificacao ='justify-between'
      alinhamento='items-center'
      >
        <Link 
        texto='bicarte' 
        tamanhoFonte='text-5xl'
        caixaFonte='uppwecase'

        />
        <List
         modeloCaixa='flex'
         distanciamento='gap-[2.5rem]'
         

         >
          <Item>
             <Link texto='modelos'
             tamanhoFonte='text-lg'
             caixaFonte='uppwecase'
             pesoFonte='font-semibold'
             efeitoSobre='hover:scaler-[2]'
             />
          </Item>
          <Item>
             <Link texto='contato'
             tamanhoFonte='text-lg'
             caixaFonte='uppwecase'
             pesoFonte='font-semibold'
             entreLetras='tracking-[0.5rem]'
             />
          </Item>
          <Item>
             <Link texto='sobre'
             tamanhoFonte='text-lg'
             caixaFonte='uppwecase'
             pesoFonte='font-semibold'
             />
          </Item>
        </List>
      </Nav>
    </Header>
    </>
  )
}

export default App;
