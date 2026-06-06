
        document.getElementById("btnCalc").addEventListener("click", function (event) {

            event.preventDefault();
            var Str1= document.getElementById("str1").value;
            var Dex1= document.getElementById("dex1").value;

            var Str2 = document.getElementById("str2").value;
            var Dex2 = document.getElementById("dex2").value;

            /*var reqF = ( Number(Str1)+Number(Str2));
            var reqD = ( Number(Dex1)+Number(Dex2)); */
            if (Str1>Str2){
            Str2=0
            }else{Str1=0}

             if (Dex1>Dex2){
            Dex2=0
            }else{Dex1=0}

            var reqF = ( Number(Str1*1.5)+Number(Str2*1.5));
            var reqD = ( Number(Dex1*1.5)+Number(Dex2*1.5)); 

            var resF =((reqF))
            var resD =((reqD))

            var CalcularF=((resF))
            var CalcularD=((resD))
           
            document.getElementById("resultado1").innerHTML = "voce precisa de em media: " + CalcularF +" de força";
            document.getElementById("resultado2").innerHTML = "voce precisa de em media: " + CalcularD +" de destreza";
        });