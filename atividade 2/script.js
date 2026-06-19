let precoGasolina= prompt ( "Digite o preço da gasolina" );
let precoAlcool= prompt ( "Digite o preço da alcoól" );


if (precoAlcool / precoGasolina <=0.7 ){
    alert("Vale a pena abastecer ácool");
}

if(precoAlcool *precoGasolina>0.7){
    alert("Vale a pena abastecer na gasolina");
}
else{
    alert("Sem valor")
}