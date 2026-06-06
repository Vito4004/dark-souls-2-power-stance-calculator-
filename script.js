
        document.getElementById("btnCalc").addEventListener("click", function (event) {

            event.preventDefault();
            var Str1= document.getElementById("str1").value;
            var Dex1= document.getElementById("dex1").value;

            var Str2 = document.getElementById("str2").value;
            var Dex2 = document.getElementById("dex2").value;

           var maiF = Math.max(Str1, Str2);
           var reqF = maiF * 1.5;

           let maiD = Math.max(Dex1, Dex2);
           let reqD = maiD * 1.5;

            var CalcularF=((reqF))
            var CalcularD=((reqD))
           
            document.getElementById("resultado1").innerHTML = "voce precisa de em media: " + CalcularF +" de força";
            document.getElementById("resultado2").innerHTML = "voce precisa de em media: " + CalcularD +" de destreza";
        });