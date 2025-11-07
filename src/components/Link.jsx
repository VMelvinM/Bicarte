
export default function Link({
  
  texto,
  tamanhoFonte,
  caixaFonte,
  pesoFonte,
  entreLetras
  
  }){

    const style =`
    ${tamanhoFonte}
    ${caixaFonte}
    ${pesoFonte}
    ${entreLetras}

    `;
  return <a className={style} href="">{texto}</a>;
}