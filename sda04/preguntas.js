/* Banco de preguntas de la SdA 04 · Vectores y rectas.
   Lo usan el repaso (sda04/repaso) y el panel de control del profesor (para ver las preguntas completas).
   Cada pregunta tiene un código fijo (k: 'p001'…) que no debe cambiar: el panel lo usa para mostrar u ocultar preguntas por grupo. */
(function(){
// Apartados del tema (separadores del panel) y nombres cortos para las filas del panel
const B={'1':'Vectores en el plano','2':'Producto escalar','3':'Puntos y vectores en el plano'};
const C={'1.1':'Fijo, libre y opuesto','1.2':'Coordenadas','1.3':'Operaciones con vectores','1.4':'Combinación lineal y bases','2.1':'Definición y signo','2.2':'Con coordenadas','2.3':'Módulo, ángulo y perpendiculares','2.4':'Proyección','3.1':'Puntos alineados','3.2':'Punto medio y simétrico'};
const S={'1.1':'Vector fijo, vector libre y vector opuesto','1.2':'Coordenadas: extremo menos origen','1.3':'Sumar, restar y multiplicar por un número','1.4':'Combinación lineal y bases','2.1':'Producto escalar: definición y signo','2.2':'Producto escalar con coordenadas','2.3':'Módulo, ángulo y vectores perpendiculares','2.4':'Proyección de un vector sobre otro','3.1':'Puntos alineados','3.2':'Punto medio y punto simétrico'};
// Enunciado: {{...}} marca las palabras clave que resalta la pista de lectura.
const Q=[
{k:'p001',s:'1.1',fig:'eq',q:String.raw`Dos vectores fijos, $\vec{AB}$ y $\vec{CD}$, {{representan el mismo vector libre}} cuando...`,
tip:'Un vector tiene tres elementos. ¿Cuántos tienen que coincidir?',o:[
{t:'tienen el mismo módulo, la misma dirección y el mismo sentido.',r:'ok',e:'Son equipolentes: coinciden en módulo, dirección y sentido.'},
{t:'tienen el mismo módulo y la misma dirección.',r:'fina',e:String.raw`Falta el sentido: $\vec{AB}$ y $\vec{BA}$ tienen el mismo módulo y la misma dirección, pero no son el mismo vector libre.`},
{t:'están sobre la misma recta.',r:'media',e:'No hace falta: basta con que sean paralelos y, además, coincidan en módulo y sentido.'},
{t:'tienen el mismo origen.',r:'facil',e:'Dos vectores con el mismo origen pueden ser completamente distintos.'}]},
{k:'p002',s:'1.1',q:String.raw`Si $\vec{AB}$ tiene módulo 5, ¿qué podemos decir de {{$\vec{BA}$}}?`,
tip:'Fíjate en el orden de las letras: ¿cuál es ahora el origen y cuál el extremo?',o:[
{t:String.raw`$\vec{BA}=-\vec{AB}$: mismo módulo y misma dirección, pero sentido contrario.`,r:'ok',e:String.raw`$\vec{BA}$ es el vector opuesto de $\vec{AB}$.`},
{t:String.raw`$\vec{BA}=\vec{AB}$, porque une los mismos puntos.`,r:'fina',e:'Unen los mismos puntos, pero el orden importa: el sentido va del origen al extremo.'},
{t:String.raw`$\vec{BA}$ tiene módulo 5, pero otra dirección.`,r:'media',e:'Los dos están sobre la misma recta: la dirección es la misma.'},
{t:String.raw`El módulo de $\vec{BA}$ es −5.`,r:'facil',e:'Un módulo nunca es negativo.'}]},
{k:'p003',s:'1.1',q:String.raw`En el videojuego de fútbol, ¿qué tipo de vector es {{la velocidad}} del balón?`,
tip:'No te preguntan por la posición del balón, sino por su velocidad.',o:[
{t:'Un vector libre: importan su módulo, su dirección y su sentido, no dónde se dibuje.',r:'ok',e:'El programa puede «trasladar» ese vector y colocarlo en cada nueva posición del balón.'},
{t:'Un vector fijo, porque el balón está en un punto concreto del campo.',r:'fina',e:'Lo que es un vector fijo es la posición del balón, no su velocidad.'},
{t:'No es un vector, sino un número, porque se mide en m/s.',r:'media',e:'La velocidad es una magnitud vectorial: además de su intensidad necesita dirección y sentido.'},
{t:'El vector nulo.',r:'facil',e:'El vector nulo no indicaría hacia dónde se mueve el balón.'}]},
{k:'p004',s:'1.2',fig:'coordAB',q:String.raw`Dados los puntos $A(-2,3)$ y $B(1,-1)$,<br>calcula las coordenadas de {{$\vec{AB}$}}.`,
tip:'Extremo menos origen. ¿Cuál es el origen de este vector?',o:[
{t:'(3, −4)',r:'ok',e:String.raw`Extremo menos origen: $(1-(-2),\,-1-3)=(3,-4)$.`},
{t:'(−3, 4)',r:'fina',e:String.raw`Es origen menos extremo: son las coordenadas de $\vec{BA}$.`},
{t:'(−1, 2)',r:'media',e:'Es la suma de las coordenadas de los puntos, no su resta.'},
{t:'5',r:'facil',e:'5 es el módulo, no las coordenadas.'}]},
{k:'p005',s:'1.2',fig:'coord32',q:String.raw`¿Qué significa que un vector tenga coordenadas $(3,-2)$ {{en la base canónica}}?`,
tip:'¿Qué coordenada indica el desplazamiento horizontal y cuál el vertical? ¿Qué indica el signo?',o:[
{t:'El vector avanza 3 unidades a la derecha y 2 hacia abajo.',r:'ok',e:'La primera coordenada es el desplazamiento horizontal y la segunda, el vertical; el signo menos indica hacia abajo.'},
{t:'El vector avanza 3 unidades hacia arriba y 2 a la izquierda.',r:'fina',e:'Se ha cambiado el orden: la primera coordenada es la horizontal.'},
{t:'El vector avanza 3 unidades a la derecha y 2 hacia arriba.',r:'media',e:'Se ha ignorado el signo de la segunda coordenada.'},
{t:'El módulo del vector es 3 − 2 = 1.',r:'facil',e:'El módulo no se obtiene restando coordenadas.'}]},
{k:'p006',s:'1.3',fig:'tri',q:String.raw`¿A qué es igual {{$\vec{AB}+\vec{BC}$}}?`,
tip:'Mira la figura: el segundo vector empieza donde acaba el primero. ¿Dónde empieza y dónde acaba el recorrido completo?',o:[
{t:String.raw`$\vec{AC}$`,r:'ok',e:'Regla del triángulo: la suma va del origen del primero (A) al extremo del segundo (C).'},
{t:String.raw`$\vec{CA}$`,r:'fina',e:String.raw`Dirección correcta, pero sentido contrario: $\vec{CA}=-\vec{AC}$.`},
{t:String.raw`$\vec{AB}$ y $\vec{BC}$ no se pueden sumar, porque no tienen el mismo origen.`,r:'media',e:'La regla del triángulo encadena precisamente vectores colocados uno a continuación del otro.'},
{t:String.raw`Al número $|\vec{AB}|+|\vec{BC}|$.`,r:'facil',e:'La suma de dos vectores es un vector, y los módulos no se suman.'}]},
{k:'p007',s:'1.3',q:String.raw`Dados $\vec u=(3,-1)$ y $\vec v=(-2,4)$,<br>calcula {{$\vec u+\vec v$}}.`,
tip:'Se suman las coordenadas una a una. Fíjate bien en la segunda: cuidado con los signos.',o:[
{t:'(1, 3)',r:'ok',e:String.raw`$(3+(-2),\,-1+4)=(1,3)$.`},
{t:'(1, −5)',r:'fina',e:String.raw`La $x$ está bien, pero en la $y$ se ha restado en lugar de sumar: $-1-4=-5$.`},
{t:'(1, 5)',r:'media',e:String.raw`La $x$ está bien, pero en la $y$ se ha perdido el signo de $-1$: se ha hecho $1+4=5$.`},
{t:'4',r:'facil',e:'La suma de dos vectores es un vector, no un número.'}]},
{k:'p008',s:'1.3',fig:'par',q:String.raw`Dibujamos $\vec u$ y $\vec v$ con el mismo origen y completamos el paralelogramo. ¿Qué representa {{$\vec u-\vec v$}}?`,
tip:String.raw`Piensa qué vector hay que sumarle a $\vec v$ para llegar a $\vec u$.`,o:[
{t:String.raw`La otra diagonal, desde el extremo de $\vec v$ hasta el extremo de $\vec u$.`,r:'ok',e:String.raw`Como $\vec v+(\vec u-\vec v)=\vec u$, el vector $\vec u-\vec v$ va del extremo de $\vec v$ al extremo de $\vec u$.`},
{t:String.raw`La otra diagonal, desde el extremo de $\vec u$ hasta el extremo de $\vec v$.`,r:'fina',e:String.raw`Diagonal correcta, sentido contrario: eso es $\vec v-\vec u$.`},
{t:'La diagonal que sale del origen común.',r:'media',e:String.raw`Esa diagonal es $\vec u+\vec v$.`},
{t:'Uno de los lados del paralelogramo.',r:'facil',e:String.raw`Los lados son $\vec u$ y $\vec v$ (o vectores iguales a ellos).`}]},
{k:'p009',s:'1.3',fig:'menos2u',q:String.raw`¿Cómo es el vector {{$-2\vec u$}} comparado con $\vec u$?`,
tip:'Fíjate en el signo del número y en su valor absoluto por separado.',o:[
{t:'Misma dirección, sentido contrario y el doble de módulo.',r:'ok',e:String.raw`Como $k=-2<0$, el sentido cambia; el módulo es $|k|\cdot|\vec u|=2|\vec u|$.`},
{t:String.raw`Misma dirección, sentido contrario y módulo $-2|\vec u|$.`,r:'fina',e:String.raw`Dirección y sentido bien, pero el módulo se multiplica por $|k|$: un módulo nunca es negativo.`},
{t:String.raw`Misma dirección y mismo sentido que $\vec u$, y el doble de módulo.`,r:'media',e:'Se ha olvidado el signo: si k es negativo, el sentido se invierte.'},
{t:String.raw`Es perpendicular a $\vec u$.`,r:'facil',e:'Multiplicar por un número nunca cambia la dirección.'}]},
{k:'p010',s:'1.3',q:String.raw`Dados los vectores $(-6,9)$ y $(2,-3)$,<br>¿qué {{relación}} hay entre ellos?`,
tip:'Divide coordenada a coordenada. Si sale siempre el mismo número, ¿qué signo tiene?',o:[
{t:'Son paralelos y tienen sentido contrario.',r:'ok',e:String.raw`$\frac{2}{-6}=\frac{-3}{9}=-\frac13<0$: paralelos y de sentido contrario.`},
{t:'Son paralelos y tienen el mismo sentido.',r:'fina',e:String.raw`Son paralelos, pero $k=-\frac13$ es negativo: el sentido es contrario.`},
{t:'No son paralelos, porque los signos de sus coordenadas son distintos.',r:'media',e:'Lo que importa es la proporcionalidad, aunque la constante sea negativa.'},
{t:'Son perpendiculares.',r:'facil',e:'Sus coordenadas son proporcionales: son paralelos, no perpendiculares.'}]},
{k:'p011',s:'1.4',q:String.raw`Sea $B=\{\vec e_1,\vec e_2\}$ una base y $\vec w=3\vec e_1+2\vec e_2$.<br>¿Qué significan {{los números 3 y 2}}?`,
tip:'Piensa en qué papel tienen los números que multiplican a los vectores de una combinación lineal.',o:[
{t:String.raw`Son las coordenadas de $\vec w$ en la base $B$: $\vec w=(3,2)_B$.`,r:'ok',e:'Los coeficientes de la combinación lineal son las coordenadas del vector en esa base.'},
{t:String.raw`Son las coordenadas de $\vec w$ en la base canónica.`,r:'fina',e:'Solo si B fuera la base canónica. En general, el mismo vector tiene otras coordenadas en la canónica.'},
{t:String.raw`Son los módulos de $\vec e_1$ y $\vec e_2$.`,r:'media',e:'3 y 2 multiplican a los vectores; no son sus longitudes.'},
{t:String.raw`Su suma, $3+2=5$, es el módulo de $\vec w$.`,r:'facil',e:'El módulo no se obtiene sumando coeficientes.'}]},
{k:'p012',s:'1.4',q:String.raw`Dados la base $B=\{(1,1),(-1,1)\}$ y el vector $\vec w=3\cdot(1,1)+2\cdot(-1,1)$,<br>¿cuáles son las coordenadas de $\vec w$ {{en la base $B$}}?`,
tip:'Te piden las coordenadas en la base B, no en la canónica. ¿Hace falta hacer alguna cuenta?',o:[
{t:String.raw`$(3,2)_B$`,r:'ok',e:'Los coeficientes de la combinación lineal son directamente las coordenadas en B.'},
{t:String.raw`$(1,5)_B$`,r:'fina',e:String.raw`$(1,5)$ es el resultado de hacer la cuenta: son las coordenadas en la base canónica, no en $B$.`},
{t:String.raw`$(2,3)_B$`,r:'media',e:'El orden importa: el primer número va con el primer vector de la base.'},
{t:'5',r:'facil',e:'Las coordenadas son dos números, no uno.'}]},
{k:'p013',s:'1.4',q:String.raw`Observa esta combinación lineal:<br>$(-1,5)=2\cdot(1,1)+3\cdot(-1,1)$<br>¿Cuál es {{la base}} y cuáles son {{las coordenadas}} de $(-1,5)$ en esa base?`,
tip:'Distingue qué se multiplica (vectores) y qué multiplica (números).',o:[
{t:String.raw`Base $\{(1,1),(-1,1)\}$; coordenadas: $(2,3)$.`,r:'ok',e:String.raw`Los vectores que se combinan forman la base y los coeficientes son las coordenadas: $(-1,5)=(2,3)_B$.`},
{t:String.raw`Base $\{(1,1),(-1,1)\}$; coordenadas: $(-1,5)$.`,r:'fina',e:String.raw`La base es correcta, pero $(-1,5)$ son las coordenadas en la base canónica.`},
{t:String.raw`Base $\{(2,3)\}$; coordenadas: $(1,1)$ y $(-1,1)$.`,r:'media',e:'Se han cambiado los papeles: los números que multiplican son las coordenadas y los vectores son la base.'},
{t:String.raw`Base $\{(-1,5)\}$; coordenadas: $(2,3)$.`,r:'facil',e:'Una base del plano tiene dos vectores.'}]},
{k:'p014',s:'1.4',q:String.raw`¿Cuál de estos pares de vectores {{forma una base}} del plano?`,
tip:'Dos vectores forman base si no son paralelos. Comprueba si uno es múltiplo del otro, también con números negativos.',o:[
{t:String.raw`$\{(1,2),(-2,1)\}$`,r:'ok',e:'No son paralelos (de hecho, son perpendiculares): son linealmente independientes.'},
{t:String.raw`$\{(1,2),(-1,-2)\}$`,r:'fina',e:String.raw`Parecen distintos por los signos, pero $(-1,-2)=-1\cdot(1,2)$: son paralelos.`},
{t:String.raw`$\{(1,2),(2,4)\}$`,r:'media',e:String.raw`$(2,4)=2\cdot(1,2)$: son paralelos.`},
{t:String.raw`$\{(1,2),(0,0)\}$`,r:'facil',e:'El vector nulo no puede formar parte de una base.'}]},
{k:'p015',s:'2.1',q:String.raw`Si $\vec u\cdot\vec v<0$, ¿qué podemos asegurar sobre {{el ángulo que forman}} $\vec u$ y $\vec v$?`,
tip:'Te preguntan por el ángulo, no por las coordenadas. ¿Qué parte de la definición puede hacer negativo el producto?',o:[
{t:'Es obtuso.',r:'ok',e:String.raw`Los módulos son positivos, así que el signo de $|\vec u||\vec v|\cos\alpha$ lo decide $\cos\alpha$: negativo si $90^\circ<\alpha\le 180^\circ$.`},
{t:'Uno de los dos vectores tiene alguna coordenada negativa.',r:'fina',e:String.raw`Tienta, pero no es lo que se pregunta y además es falso: $(-1,0)\cdot(-2,0)=2>0$ con todas las coordenadas negativas.`},
{t:'Es agudo.',r:'media',e:String.raw`Con ángulo agudo $\cos\alpha>0$ y el producto sería positivo.`},
{t:'Es imposible: el producto escalar nunca es negativo porque los módulos son positivos.',r:'facil',e:String.raw`Olvida el coseno, que sí puede ser negativo.`}]},
{k:'p016',s:'2.1',q:String.raw`Sabemos que $\vec u\cdot\vec v=0$ y que $\vec u$ y $\vec v$ son {{no nulos}}. Entonces:`,
tip:'Fíjate en la condición que da el enunciado sobre los vectores. ¿Elimina alguna opción directamente?',o:[
{t:String.raw`$\vec u$ y $\vec v$ son perpendiculares.`,r:'ok',e:String.raw`Como los módulos no son 0, tiene que ser $\cos\alpha=0$, es decir, $\alpha=90^\circ$.`},
{t:'Al menos uno de los dos vectores es nulo.',r:'fina',e:'Sería una posibilidad para que el producto valga 0, pero el enunciado dice que no son nulos. Es un fallo de lectura, no de concepto.'},
{t:String.raw`$\vec u$ y $\vec v$ tienen el mismo módulo.`,r:'media',e:String.raw`El producto no dice nada de que los módulos sean iguales: $(1,0)\cdot(0,5)=0$.`},
{t:String.raw`$\vec u$ y $\vec v$ son paralelos.`,r:'facil',e:String.raw`Si fuesen paralelos, $\cos\alpha=\pm1$ y el producto no sería 0.`}]},
{k:'p017',s:'2.1',q:String.raw`El resultado de $\vec u\cdot\vec v$ es {{siempre}}:`,
tip:'«Siempre» obliga a que se cumpla en todos los casos. Busca un caso que tumbe cada opción.',o:[
{t:'Un número real (un escalar).',r:'ok',e:'Por eso se llama producto «escalar»: el resultado es un número, que puede ser positivo, negativo o cero.'},
{t:'Un número positivo.',r:'fina',e:'Es un número, sí, pero no siempre positivo: si el ángulo es obtuso es negativo.'},
{t:'Un vector.',r:'media',e:'Multiplicar dos vectores con el producto escalar no da un vector.'},
{t:'Un vector perpendicular a los dos.',r:'facil',e:'Eso no tiene nada que ver con el producto escalar del plano.'}]},
{k:'p018',s:'2.1',q:String.raw`¿A qué es igual $\vec u\cdot\vec u$?`,
tip:'Es el producto de un vector por sí mismo. ¿Qué ángulo forma un vector consigo mismo?',o:[
{t:String.raw`$|\vec u|^2$`,r:'ok',e:String.raw`$\vec u\cdot\vec u=|\vec u||\vec u|\cos 0^\circ=|\vec u|^2$.`},
{t:String.raw`$|\vec u|$`,r:'fina',e:String.raw`Faltaría elevar al cuadrado: el módulo aparece dos veces. Al revés sí: $|\vec u|=\sqrt{\vec u\cdot\vec u}$.`},
{t:String.raw`$2|\vec u|$`,r:'media',e:'Se multiplican los módulos, no se suman.'},
{t:'0',r:'facil',e:String.raw`Un vector no es perpendicular a sí mismo (salvo que sea el nulo).`}]},
{k:'p019',s:'2.1',q:String.raw`Dados $|\vec u|=1$, $|\vec v|=1$ y que {{forman un ángulo de $60^\circ$}},<br>calcula $\vec u\cdot\vec v$.`,
tip:'Escribe la definición antes de sustituir. ¿Qué razón trigonométrica aparece?',o:[
{t:String.raw`$\frac12$`,r:'ok',e:String.raw`$1\cdot1\cdot\cos60^\circ=\frac12$.`},
{t:String.raw`$\frac{\sqrt3}{2}$`,r:'fina',e:String.raw`Es lo que sale con $\sin60^\circ$. La definición usa el coseno.`},
{t:'0',r:'media',e:'Ser unitarios no los hace perpendiculares: haría falta un ángulo de 90°.'},
{t:String.raw`$-\frac12$`,r:'facil',e:String.raw`Con ángulo agudo el producto es positivo. $-\frac12$ sería el valor para $120^\circ$.`}]},
{k:'p020',s:'2.1',q:String.raw`Si $\vec u\cdot\vec v=5$, ¿cuánto vale {{$\vec v\cdot\vec u$}}?`,
tip:'Fíjate en el orden de los vectores. ¿Cambia algo en la definición si los intercambias?',o:[
{t:'5',r:'ok',e:String.raw`El producto escalar es conmutativo: $\vec v\cdot\vec u=\vec u\cdot\vec v$.`},
{t:'−5',r:'fina',e:String.raw`Es la confusión con los vectores fijos, donde sí $\vec{BA}=-\vec{AB}$. Aquí el resultado es un número y no cambia.`},
{t:'No se puede saber sin conocer las coordenadas.',r:'media',e:String.raw`No hacen falta: $|\vec v||\vec u|\cos\alpha$ es lo mismo que $|\vec u||\vec v|\cos\alpha$.`},
{t:String.raw`$\frac15$`,r:'facil',e:'Cambiar el orden no invierte el número.'}]},
{k:'p021',s:'2.1',q:String.raw`Si $|\vec u|=2$ y $|\vec v|=5$, ¿cuál es el {{mayor valor posible}} de $\vec u\cdot\vec v$ y {{cuándo}} se alcanza?`,
tip:'Hay dos cosas que comprobar: el valor y la situación. Una opción puede acertar una y fallar la otra.',o:[
{t:String.raw`10, cuando $\vec u$ y $\vec v$ tienen la misma dirección y el mismo sentido.`,r:'ok',e:String.raw`El máximo de $\cos\alpha$ es 1, con $\alpha=0^\circ$: $2\cdot5\cdot1=10$.`},
{t:String.raw`10, cuando $\vec u$ y $\vec v$ son perpendiculares.`,r:'fina',e:'El valor es correcto, pero si son perpendiculares el producto es 0.'},
{t:'No hay máximo: crece sin límite según el ángulo.',r:'media',e:String.raw`El coseno está entre −1 y 1, así que el producto está entre −10 y 10.`},
{t:'7',r:'facil',e:'Es la suma de los módulos; el producto escalar multiplica.'}]},
{k:'p022',s:'2.2',q:String.raw`Dados $\vec u=(3,-2)$ y $\vec v=(4,5)$,<br>calcula $\vec u\cdot\vec v$.`,
tip:'Primera por primera, más segunda por segunda. Cuidado con el signo.',o:[
{t:'2',r:'ok',e:String.raw`$3\cdot4+(-2)\cdot5=12-10=2$.`},
{t:'22',r:'fina',e:String.raw`Se ha perdido el signo: $(-2)\cdot5=-10$, no $+10$.`},
{t:'7',r:'media',e:String.raw`Se han cruzado las coordenadas: $3\cdot5+(-2)\cdot4$.`},
{t:String.raw`$(12,-10)$`,r:'facil',e:'El producto escalar es un número; hay que sumar los dos productos.'}]},
{k:'p023',s:'2.2',q:String.raw`Si $\vec u=(u_1,u_2)$ y $\vec v=(v_1,v_2)$, la fórmula $\vec u\cdot\vec v=u_1v_1+u_2v_2$ es válida {{cuando las coordenadas están en una base}}...`,
tip:'Piensa qué tienen que cumplir los vectores de la base para que la fórmula sea tan sencilla.',o:[
{t:'ortonormal.',r:'ok',e:String.raw`Hace falta $\vec e_1\cdot\vec e_2=0$ (perpendiculares) y $\vec e_1\cdot\vec e_1=\vec e_2\cdot\vec e_2=1$ (unitarios).`},
{t:'ortogonal.',r:'fina',e:String.raw`Con vectores perpendiculares pero no unitarios aparecerían $|\vec e_1|^2$ y $|\vec e_2|^2$ en la fórmula.`},
{t:'cualquiera.',r:'media',e:String.raw`En una base cualquiera salen términos con $\vec e_1\cdot\vec e_2$.`},
{t:String.raw`...da igual la base: solo vale si $\vec u$ y $\vec v$ son perpendiculares.`,r:'facil',e:'La fórmula depende de la base, no de los vectores que multiplicas.'}]},
{k:'p024',s:'2.2',q:String.raw`Dados $\vec u=(0,3)$ y $\vec v=(0,-1)$,<br>calcula {{$\vec u\cdot(2\vec v)$}}.`,
tip:'Lee bien qué vector se multiplica. ¿Es $\vec v$ o es otro?',o:[
{t:'−6',r:'ok',e:String.raw`$2\vec v=(0,-2)$ y $(0,3)\cdot(0,-2)=0-6=-6$. También $2(\vec u\cdot\vec v)=2\cdot(-3)$.`},
{t:'−3',r:'fina',e:String.raw`Es $\vec u\cdot\vec v$: se ha olvidado el 2.`},
{t:'6',r:'media',e:String.raw`Error de signo: $3\cdot(-2)$ es negativo.`},
{t:String.raw`$(0,-6)$`,r:'facil',e:'El resultado tiene que ser un número, no se multiplica coordenada a coordenada.'}]},
{k:'p025',s:'2.3',q:String.raw`Dados $\vec u=(2,k)$ y $\vec v=(3,-6)$,<br>¿para qué valor de $k$ son {{perpendiculares}}?`,
tip:'Perpendiculares, no paralelos. ¿Qué condición corresponde a cada palabra?',o:[
{t:'k = 1',r:'ok',e:String.raw`$2\cdot3+k(-6)=0\implies 6-6k=0\implies k=1$.`},
{t:'k = −4',r:'fina',e:String.raw`Es el valor que los hace paralelos ($\frac{2}{3}=\frac{k}{-6}$). Se pedían perpendiculares.`},
{t:'k = −1',r:'media',e:String.raw`Error de signo al despejar: $(2,-1)\cdot(3,-6)=12\neq0$.`},
{t:'k = 0',r:'facil',e:String.raw`$(2,0)\cdot(3,-6)=6\neq0$.`}]},
{k:'p026',s:'2.3',q:String.raw`Dados $\vec u=(2,1)$ y $\vec v=(k,2)$,<br>¿para qué valor de $k$ son {{perpendiculares}}?`,
tip:'Invierte las coordenadas de $\vec u$ y cambia un signo: ¿qué vector perpendicular tiene un 2 en la segunda coordenada?',o:[
{t:'k = −1',r:'ok',e:String.raw`$2k+2=0\implies k=-1$. Invirtiendo: $(-1,2)$ es perpendicular a $(2,1)$.`},
{t:'k = 4',r:'fina',e:String.raw`Es el valor que los hace paralelos: $(4,2)=2\cdot(2,1)$. Se pedían perpendiculares.`},
{t:'k = 1',r:'media',e:String.raw`Error de signo: $(1,2)\cdot(2,1)=4\neq0$.`},
{t:'k = 0',r:'facil',e:String.raw`$(0,2)\cdot(2,1)=2\neq0$.`}]},
{k:'p027',s:'2.3',q:String.raw`Dado $\vec u=(-3,4)$,<br>calcula $|\vec u|$.`,
tip:'El cuadrado de un número negativo es positivo.',o:[
{t:'5',r:'ok',e:String.raw`$\sqrt{(-3)^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$.`},
{t:String.raw`$\sqrt7$`,r:'fina',e:String.raw`Sale de hacer $16-9$: $(-3)^2=9$, positivo, y se suma.`},
{t:'7',r:'media',e:'Es sumar los valores absolutos; el módulo no se calcula así.'},
{t:'−5',r:'facil',e:'Un módulo nunca es negativo.'}]},
{k:'p028',s:'2.3',q:String.raw`Dados $\vec u=(1,2)$ y $\vec v=(-2,1)$,<br>¿qué ángulo forman?`,
tip:'Calcula primero el producto escalar. Si sale 0, piensa qué significa antes de dividir.',o:[
{t:'90°',r:'ok',e:String.raw`$\vec u\cdot\vec v=-2+2=0$, luego $\cos\alpha=0$ y $\alpha=90^\circ$.`},
{t:'El ángulo no se puede calcular, porque se divide entre 0.',r:'fina',e:String.raw`El 0 está en el numerador: $\cos\alpha=\frac{0}{\sqrt5\cdot\sqrt5}=0$. Dividir 0 entre algo sí se puede.`},
{t:'0°',r:'media',e:String.raw`Se confunde $\cos\alpha=0$ con $\alpha=0^\circ$; $\cos0^\circ=1$.`},
{t:'180°',r:'facil',e:'Serían vectores de sentidos opuestos, y no lo son.'}]},
{k:'p029',s:'2.3',fig:'ang45',q:String.raw`Dados $\vec u=(1,1)$ y $\vec v=(0,1)$,<br>¿qué ángulo forman?`,
tip:'El signo del producto escalar te dice si el ángulo es agudo u obtuso antes de calcular nada.',o:[
{t:'45°',r:'ok',e:String.raw`$\cos\alpha=\frac{1}{\sqrt2\cdot1}=\frac{\sqrt2}{2}\implies\alpha=45^\circ$.`},
{t:'135°',r:'fina',e:String.raw`Es el ángulo con coseno $-\frac{\sqrt2}{2}$. El producto es positivo, así que el ángulo es agudo.`},
{t:'90°',r:'media',e:'El producto escalar vale 1, no 0: no son perpendiculares.'},
{t:'−45°',r:'facil',e:'Un ángulo entre vectores no es negativo.'}]},
{k:'p030',s:'2.3',fig:'ang135',q:String.raw`Dados $\vec u=(1,1)$ y $\vec v=(-1,0)$,<br>¿qué ángulo forman?`,
tip:'El signo del producto escalar te dice si el ángulo es agudo u obtuso antes de calcular nada.',o:[
{t:'135°',r:'ok',e:String.raw`$\cos\alpha=\frac{-1}{\sqrt2\cdot1}=-\frac{\sqrt2}{2}\implies\alpha=135^\circ$.`},
{t:'45°',r:'fina',e:'Se ha perdido el signo menos: el producto es negativo, así que el ángulo es obtuso.'},
{t:'225°',r:'media',e:'El ángulo entre dos vectores está entre 0° y 180°.'},
{t:'−45°',r:'facil',e:'Un ángulo entre vectores no es negativo.'}]},
{k:'p031',s:'2.3',q:String.raw`Dado $\vec u=(3,-5)$,<br>¿cuál de estos vectores es {{perpendicular}} a $\vec u$?`,
tip:'Comprueba cada opción con el producto escalar: tiene que dar 0.',o:[
{t:'(5, 3)',r:'ok',e:String.raw`Es $(-b,a)$: $3\cdot5+(-5)\cdot3=0$.`},
{t:'(5, −3)',r:'fina',e:String.raw`Se cambian de orden pero los signos no cuadran: $15+15=30\neq0$.`},
{t:'(−3, 5)',r:'media',e:String.raw`Es $-\vec u$: paralelo, no perpendicular.`},
{t:'(6, −10)',r:'facil',e:String.raw`Es $2\vec u$: misma dirección.`}]},
{k:'p032',s:'2.3',q:String.raw`Dado $\vec u=(6,-8)$,<br>¿cuál es un vector unitario con {{la misma dirección y el mismo sentido}} que $\vec u$?`,
tip:'Son tres condiciones: unitario, misma dirección y mismo sentido. Comprueba las tres.',o:[
{t:String.raw`$\left(\frac{6}{10},-\frac{8}{10}\right)$`,r:'ok',e:String.raw`$|\vec u|=10$ y $\frac{\vec u}{10}=\left(\frac{6}{10},-\frac{8}{10}\right)$.`},
{t:String.raw`$\left(-\frac{6}{10},\frac{8}{10}\right)$`,r:'fina',e:'Es unitario y tiene la misma dirección, pero sentido contrario.'},
{t:String.raw`$\left(\frac{6}{14},-\frac{8}{14}\right)$`,r:'media',e:'Se ha dividido entre 6 + 8; hay que dividir entre el módulo, 10.'},
{t:'(1, −1)',r:'facil',e:String.raw`Su módulo es $\sqrt2$, no 1.`}]},
{k:'p033',s:'2.3',q:String.raw`Dados $|\vec u|=2$, $|\vec v|=3$ y $\vec u\cdot\vec v=3$,<br>¿qué expresión da {{el ángulo $\alpha$}} que forman $\vec u$ y $\vec v$?`,
tip:String.raw`Escribe la definición $\vec u\cdot\vec v=|\vec u||\vec v|\cos\alpha$ y despeja: primero $\cos\alpha$, luego $\alpha$.`,o:[
{t:String.raw`$\alpha=\arccos\dfrac{3}{2\cdot3}$`,r:'ok',e:String.raw`Se despeja $\cos\alpha=\frac{3}{2\cdot3}$ y luego el ángulo con el arcocoseno.`},
{t:String.raw`$\alpha=\text{arcsen}\,\dfrac{3}{2\cdot3}$`,r:'fina',e:'La definición usa el coseno, no el seno.'},
{t:String.raw`$\alpha=\arccos\dfrac{2\cdot3}{3}$`,r:'media',e:'Está invertida: además daría un coseno igual a 2, que es imposible.'},
{t:String.raw`$\alpha=\dfrac{3}{2\cdot3}$`,r:'facil',e:'Eso es el coseno del ángulo, no el ángulo.'}]},
{k:'p034',s:'2.4',fig:'proy',q:String.raw`Si la proyección de $\vec u$ sobre $\vec v$ es {{negativa}}, entonces:`,
tip:'La proyección tiene el mismo signo que el producto escalar. ¿Qué dice ese signo?',o:[
{t:String.raw`Los vectores $\vec u$ y $\vec v$ forman un ángulo obtuso.`,r:'ok',e:String.raw`$\text{proy}=|\vec u|\cos\alpha<0\iff\cos\alpha<0$.`},
{t:String.raw`Los vectores $\vec u$ y $\vec v$ tienen la misma dirección y sentidos opuestos.`,r:'fina',e:'Es un caso posible (180°), pero no el único: cualquier ángulo obtuso da proyección negativa.'},
{t:String.raw`$|\vec u|<|\vec v|$`,r:'media',e:'El signo no depende de qué módulo es mayor.'},
{t:'No puede ser: una proyección es una longitud.',r:'facil',e:'La proyección lleva signo; su valor absoluto es la longitud de la sombra.'}]},
{k:'p035',s:'2.4',fig:'sombraV',q:String.raw`En la figura, ¿qué representa {{el segmento verde}}?`,
tip:'Fíjate sobre qué vector está el segmento verde y desde qué extremo baja la línea discontinua.',o:[
{t:String.raw`La proyección de $\vec u$ sobre $\vec v$.`,r:'ok',e:String.raw`El segmento verde está sobre la dirección de $\vec v$: es la sombra de $\vec u$ sobre $\vec v$.`},
{t:String.raw`La proyección de $\vec v$ sobre $\vec u$.`,r:'fina',e:String.raw`Al revés: la sombra cae sobre el vector sobre el que se proyecta, y aquí está sobre $\vec v$.`},
{t:String.raw`El producto escalar $\vec u\cdot\vec v$.`,r:'media',e:String.raw`La proyección no es el producto escalar: $\vec u\cdot\vec v=|\vec v|\cdot\text{proy}$, así que solo coinciden si $|\vec v|=1$.`},
{t:String.raw`El vector $\vec v$.`,r:'facil',e:String.raw`$\vec v$ es la flecha completa; el segmento verde es solo la sombra de $\vec u$.`}]},
{k:'p036',s:'2.4',fig:'sombraU',q:String.raw`En la figura, ¿qué representa {{el segmento verde}}?`,
tip:'Fíjate sobre qué vector está el segmento verde y desde qué extremo baja la línea discontinua.',o:[
{t:String.raw`La proyección de $\vec v$ sobre $\vec u$.`,r:'ok',e:String.raw`La perpendicular baja desde el extremo de $\vec v$ y la sombra cae sobre la recta de $\vec u$. Cae hacia atrás porque el ángulo es obtuso: la proyección es negativa.`},
{t:String.raw`La proyección de $\vec u$ sobre $\vec v$.`,r:'fina',e:String.raw`Al revés: la sombra está sobre la recta de $\vec u$, así que es la proyección de $\vec v$ sobre $\vec u$.`},
{t:String.raw`El producto escalar $\vec u\cdot\vec v$.`,r:'media',e:String.raw`La proyección no es el producto escalar: $\vec u\cdot\vec v=|\vec u|\cdot\text{proy}$, así que solo coinciden si $|\vec u|=1$.`},
{t:String.raw`El vector $\vec u$.`,r:'facil',e:String.raw`$\vec u$ es la flecha completa; el segmento verde es solo la sombra de $\vec v$.`}]},
{k:'p037',s:'2.4',q:String.raw`Dados $\vec u=(2,1)$ y $\vec v=(3,4)$, ¿qué cociente da {{la proyección de $\vec u$ sobre $\vec v$}}?`,
tip:'Arriba va el producto escalar. ¿Y abajo? Piensa sobre qué vector cae la sombra.',o:[
{t:String.raw`$\dfrac{10}{5}$`,r:'ok',e:String.raw`$\text{proy}_{\vec v}\,\vec u=\dfrac{\vec u\cdot\vec v}{|\vec v|}$, con $\vec u\cdot\vec v=2\cdot3+1\cdot4=10$ y $|\vec v|=\sqrt{9+16}=5$.`},
{t:String.raw`$\dfrac{11}{5}$`,r:'fina',e:String.raw`El denominador es correcto, pero el producto escalar se ha hecho cruzado: $2\cdot4+1\cdot3=11$. Hay que multiplicar primera por primera y segunda por segunda.`},
{t:String.raw`$\dfrac{10}{\sqrt5}$`,r:'media',e:String.raw`Se ha dividido entre $|\vec u|=\sqrt5$: eso es la proyección de $\vec v$ sobre $\vec u$.`},
{t:String.raw`$\dfrac{(6,4)}{5}$`,r:'facil',e:String.raw`La proyección es un número; el producto escalar no se queda en un vector $(6,4)$, hay que sumar: $6+4$.`}]},
{k:'p038',s:'2.4',q:String.raw`Con $\vec u=(2,1)$ y $\vec v=(3,4)$, la proyección de $\vec u$ sobre $\vec v$ vale 2. ¿Qué cálculo da {{el vector proyección}} de $\vec u$ sobre $\vec v$?`,
tip:String.raw`La proyección ya te da la longitud de la sombra. Falta darle la dirección de $\vec v$ sin cambiar esa longitud.`,o:[
{t:String.raw`$2\cdot\dfrac{(3,4)}{5}$`,r:'ok',e:String.raw`$\dfrac{(3,4)}{5}=\dfrac{\vec v}{|\vec v|}$ es el unitario de $\vec v$; al multiplicarlo por la proyección se obtiene $\left(\frac65,\frac85\right)$.`},
{t:String.raw`$2\cdot\dfrac{(2,1)}{\sqrt5}$`,r:'fina',e:String.raw`$\dfrac{(2,1)}{\sqrt5}=\dfrac{\vec u}{|\vec u|}$ es el unitario de $\vec u$. La sombra cae sobre $\vec v$, así que hay que usar el unitario de $\vec v$.`},
{t:String.raw`$2\cdot(3,4)$`,r:'media',e:String.raw`Falta hacer unitario $\vec v$: así el vector sale 5 veces más largo que la sombra.`},
{t:String.raw`$2+\dfrac{(3,4)}{5}$`,r:'facil',e:'No se puede sumar un número y un vector: la proyección multiplica al unitario.'}]},
{k:'p039',s:'2.4',q:String.raw`El vector proyección de $\vec u$ sobre $\vec v$ es $\vec p=\dfrac{\vec u\cdot\vec v}{|\vec v|}\cdot\dfrac{\vec v}{|\vec v|}=\dfrac{\vec u\cdot\vec v}{|\vec v|^2}\,\vec v$.<br>¿Qué {{pasos}} hay dentro de esta fórmula?`,
tip:'Lee la fórmula por partes: ¿qué es la primera fracción, un número o un vector? ¿Y la segunda?',o:[
{t:String.raw`1. Sacar la proyección.<br>2. Calcular el vector unitario de $\vec v$.<br>3. Multiplicar 1 y 2.`,r:'ok',e:String.raw`La proyección da la longitud de la sombra, el unitario de $\vec v$ da su dirección y el producto da el vector.`},
{t:String.raw`1. Sacar la proyección.<br>2. Calcular el vector unitario de $\vec u$.<br>3. Multiplicar 1 y 2.`,r:'fina',e:String.raw`La sombra cae sobre $\vec v$, así que la dirección es la de $\vec v$, no la de $\vec u$.`},
{t:String.raw`1. Calcular $\vec u\cdot\vec v$.<br>2. Calcular el vector unitario de $\vec v$.<br>3. Multiplicar 1 y 2.`,r:'media',e:String.raw`El producto escalar no es la proyección: falta dividirlo entre $|\vec v|$.`},
{t:String.raw`1. Sacar la proyección.<br>2. Calcular el vector unitario de $\vec v$.<br>3. Sumar 1 y 2.`,r:'facil',e:'No se puede sumar un número y un vector: hay que multiplicar.'}]},
{k:'p040',s:'3.1',fig:'alin',q:String.raw`Dados tres puntos $A$, $B$ y $C$, ¿qué {{método}} se sigue para ver si están alineados?`,
tip:'Piensa en los vectores que van de un punto al siguiente. ¿Qué tiene que pasarles para que los tres puntos estén en la misma recta?',o:[
{t:String.raw`Se calculan $\vec{AB}$ y $\vec{BC}$ y se comprueba si son paralelos (coordenadas proporcionales).`,r:'ok',e:String.raw`Si son paralelos tienen la misma dirección, y como comparten el punto $B$, los tres puntos están en la misma recta.`},
{t:String.raw`Se calculan $\vec{AB}$ y $\vec{BC}$ y se comprueba si son iguales.`,r:'fina',e:String.raw`Si son iguales, sí están alineados ($B$ es el punto medio), pero no hace falta tanto: basta con que sean paralelos.`},
{t:String.raw`Se calculan $\vec{AB}$ y $\vec{BC}$ y se comprueba si su producto escalar es 0.`,r:'media',e:'El producto escalar nulo indica que son perpendiculares, no que estén alineados.'},
{t:String.raw`Se suman las coordenadas de $A$ y $B$ y se comprueba si da $C$.`,r:'facil',e:'Sumar puntos no tiene sentido aquí: la alineación se estudia con los vectores entre ellos.'}]},
{k:'p041',s:'3.1',q:String.raw`Dados $A(0,1)$, $B(1,3)$ y $C(3,m)$, ¿qué {{ecuación}} permite calcular $m$ para que estén alineados?`,
tip:String.raw`Escribe $\vec{AB}$ y $\vec{BC}$ como «extremo menos origen». ¿Qué relación tiene que haber entre sus coordenadas?`,o:[
{t:String.raw`$\dfrac{1-0}{3-1}=\dfrac{3-1}{m-3}$`,r:'ok',e:String.raw`$\vec{AB}=(1-0,\,3-1)=(1,2)$ y $\vec{BC}=(3-1,\,m-3)=(2,m-3)$ deben ser proporcionales: $\frac12=\frac{2}{m-3}\implies m=7$.`},
{t:String.raw`$\dfrac{1-0}{3-1}=\dfrac{3-1}{3-m}$`,r:'fina',e:String.raw`La segunda coordenada de $\vec{BC}$ está restada al revés: es $m-3$ (extremo menos origen), no $3-m$. Saldría $m=-1$.`},
{t:String.raw`$\dfrac{1-0}{3-1}=\dfrac{m-3}{3-1}$`,r:'media',e:String.raw`La $m$ está mal colocada: hay que comparar primeras coordenadas entre sí y segundas entre sí. Saldría $m=4$.`},
{t:String.raw`$\dfrac{0}{1}=\dfrac{1}{3}=\dfrac{3}{m}$`,r:'facil',e:'Se han usado las coordenadas de los puntos, no las de los vectores AB y BC.'}]},
{k:'p042',s:'3.2',fig:'medio',q:String.raw`¿Qué cálculo da {{el punto medio}} del segmento de extremos $A(2,6)$ y $B(4,-2)$?`,
tip:'El punto medio está a mitad de camino entre los dos extremos. ¿Qué operación haces para calcular una media?',o:[
{t:String.raw`$\left(\dfrac{2+4}{2},\,\dfrac{6+(-2)}{2}\right)$`,r:'ok',e:String.raw`Cada coordenada del punto medio es la media de las de los extremos: $M=(3,2)$.`},
{t:String.raw`$\left(\dfrac{4-2}{2},\,\dfrac{-2-6}{2}\right)$`,r:'fina',e:String.raw`Eso es $\frac12\vec{AB}$, un vector, no un punto. Faltaría sumárselo a $A$: $M=A+\frac12\vec{AB}$.`},
{t:String.raw`$\left(\dfrac{2+4}{2},\,\dfrac{6+2}{2}\right)$`,r:'media',e:String.raw`Se ha perdido el signo de $-2$: la segunda coordenada es $\frac{6+(-2)}{2}=2$, no $4$.`},
{t:String.raw`$\big(4-2,\;-2-6\big)$`,r:'facil',e:String.raw`Ese es el vector $\vec{AB}$, no un punto del segmento.`}]},
{k:'p043',s:'3.2',fig:'extremo',q:String.raw`$M(4,5)$ es el punto medio del segmento $AB$ y $A(1,3)$. ¿Cuál es {{el extremo $B$}}?`,
tip:String.raw`$M$ está justo en el centro: para llegar a $B$ hay que avanzar desde $M$ lo mismo que se avanzó de $A$ a $M$.`,o:[
{t:'(7, 7)',r:'ok',e:String.raw`De $M=\frac{A+B}{2}$ se despeja $B=2M-A=(7,7)$. Comprobación: el punto medio de $(1,3)$ y $(7,7)$ es $(4,5)$.`},
{t:'(−2, 1)',r:'fina',e:String.raw`Se han cambiado los papeles: es $2A-M$, el simétrico de $M$ respecto de $A$. El que se duplica es el punto medio: $B=2M-A$.`},
{t:String.raw`$\left(\frac52,4\right)$`,r:'media',e:String.raw`Eso es el punto medio de $A$ y $M$, $\left(\frac{1+4}{2},\frac{3+5}{2}\right)$, que queda entre ellos; $B$ está al otro lado de $M$.`},
{t:'(3, 2)',r:'facil',e:String.raw`Ese es el vector $\vec{AM}$, no el punto $B$: habría que sumárselo a $M$.`}]},
{k:'p044',s:'3.2',fig:'sime',q:String.raw`¿Cuál es {{el simétrico}} de $A(1,2)$ respecto del punto $M(3,5)$?`,
tip:String.raw`¿Qué papel tiene $M$ en el segmento que une $A$ con su simétrico $A'$?`,o:[
{t:'(5, 8)',r:'ok',e:String.raw`$M$ es el punto medio de $A$ y $A'$, así que $A'=2M-A=(6,10)-(1,2)=(5,8)$.`},
{t:'(−1, −1)',r:'fina',e:String.raw`Se han cambiado los papeles: es $2A-M$, el simétrico de $M$ respecto de $A$. El que se duplica es el centro de simetría: $A'=2M-A$.`},
{t:String.raw`$\left(2,\frac72\right)$`,r:'media',e:String.raw`Ese es el punto medio entre $A$ y $M$; el simétrico está al otro lado de $M$, a la misma distancia.`},
{t:'(−1, −2)',r:'facil',e:'Ese es el simétrico respecto del origen, no respecto de M.'}]}
];

const F={
tri:`<svg viewBox="0 0 320 180" role="img" aria-label="Puntos A, B y C con los vectores AB y BC"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker><marker id="ahr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--red)"/></marker></defs>
<g stroke="currentColor" stroke-width="2.5" fill="none"><line x1="40" y1="150" x2="157" y2="52" marker-end="url(#ah)"/><line x1="160" y1="50" x2="277" y2="128" marker-end="url(#ah)"/></g>
<line class="sol" x1="40" y1="150" x2="276" y2="131" stroke="var(--red)" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ahr)"/>
<g fill="currentColor"><circle cx="40" cy="150" r="4"/><circle cx="160" cy="50" r="4"/><circle cx="280" cy="130" r="4"/></g>
<g font-size="17" font-weight="700" fill="currentColor"><text x="22" y="168">A</text><text x="152" y="36">B</text><text x="288" y="150">C</text></g></svg>`,
par:`<svg viewBox="0 0 320 190" role="img" aria-label="Paralelogramo formado por u y v con el mismo origen y sus dos diagonales"><defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker><marker id="ahr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--red)"/></marker></defs>
<g stroke="var(--soft)" stroke-width="1.5" fill="none" stroke-dasharray="5 5"><line x1="200" y1="160" x2="270" y2="50"/><line x1="110" y1="50" x2="270" y2="50"/></g>
<g stroke="var(--soft)" stroke-width="2" fill="none"><line x1="40" y1="160" x2="270" y2="50"/><line x1="110" y1="50" x2="200" y2="160"/></g>
<g stroke="currentColor" stroke-width="2.8" fill="none"><line x1="40" y1="160" x2="197" y2="160" marker-end="url(#ah2)"/><line x1="40" y1="160" x2="108" y2="53" marker-end="url(#ah2)"/></g>
<line class="sol" x1="110" y1="50" x2="198" y2="157" stroke="var(--red)" stroke-width="3" marker-end="url(#ahr2)"/>
<g font-size="19" font-weight="700" font-style="italic" fill="currentColor"><text x="115" y="182">u</text><text x="52" y="100">v</text></g></svg>`};
let nM=0;
function G(o){
  const U=o.u||30,p=26,[x0,x1,y0,y1]=o.r,W=(x1-x0)*U+2*p,H=(y1-y0)*U+2*p;
  const X=x=>p+(x-x0)*U,Y=y=>p+(y1-y)*U,id='m'+(++nM);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.al}"><defs><marker id="${id}k" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker><marker id="${id}r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--red)"/></marker></defs><g stroke="var(--grid)" stroke-width="1">`;
  for(let x=x0;x<=x1;x++)s+=`<line x1="${X(x)}" y1="${Y(y1)}" x2="${X(x)}" y2="${Y(y0)}"/>`;
  for(let y=y0;y<=y1;y++)s+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}"/>`;
  s+=`</g><g stroke="var(--soft)" stroke-width="1.6">`;
  if(x0<=0&&x1>=0)s+=`<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}"/>`;
  if(y0<=0&&y1>=0)s+=`<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}"/>`;
  s+=`</g>`;
  const sh=(a,b,L)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)*U;const k=(d-L)/d;return [X(a[0]),Y(a[1]),X(a[0])+(X(b[0])-X(a[0]))*k,Y(a[1])+(Y(b[1])-Y(a[1]))*k]};
  for(const e of o.it){
    const c=e.sol?'class="sol" ':'',col=e.red?'var(--red)':'currentColor',mk=e.red?id+'r':id+'k';
    if(e.v){const[a,b,c2,d]=sh(e.v[0],e.v[1],3);s+=`<line ${c}x1="${a}" y1="${b}" x2="${c2}" y2="${d}" stroke="${col}" stroke-width="2.8" ${e.dash?'stroke-dasharray="6 4" ':''}marker-end="url(#${mk})"/>`}
    if(e.l)s+=`<line ${c}x1="${X(e.l[0][0])}" y1="${Y(e.l[0][1])}" x2="${X(e.l[1][0])}" y2="${Y(e.l[1][1])}" stroke="${col}" stroke-width="2" stroke-dasharray="5 4"/>`;
    if(e.p)s+=`<circle ${c}cx="${X(e.p[0])}" cy="${Y(e.p[1])}" r="4.5" fill="${col}"/>`;
    if(e.t)s+=`<text ${c}x="${X(e.t[0])}" y="${Y(e.t[1])}" fill="${col}" font-size="${e.fs||16}" font-weight="700" ${e.it?'font-style="italic" ':''}text-anchor="middle" dominant-baseline="middle" paint-order="stroke" stroke="var(--card)" stroke-width="4">${e.s}</text>`;
    if(e.arc){const[r,a1,a2]=e.arc,R=r*U,P=t=>[X(0)+R*Math.cos(t*Math.PI/180),Y(0)-R*Math.sin(t*Math.PI/180)],[ax,ay]=P(a1),[bx,by]=P(a2);s+=`<path ${c}d="M${ax},${ay}A${R},${R} 0 0 0 ${bx},${by}" fill="none" stroke="var(--red)" stroke-width="2.2"/>`}
  }
  return s+'</svg>';
}
F.eq=`<svg viewBox="0 0 300 215" role="img" aria-label="Vectores AB y CD formando el paralelogramo ABDC"><defs><marker id="eqk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
<g stroke="var(--soft)" stroke-width="1.6" stroke-dasharray="5 5"><line x1="40" y1="110" x2="110" y2="160"/><line x1="170" y1="40" x2="240" y2="90"/></g>
<g stroke="currentColor" stroke-width="2.8"><line x1="40" y1="110" x2="167" y2="42" marker-end="url(#eqk)"/><line x1="110" y1="160" x2="237" y2="92" marker-end="url(#eqk)"/></g>
<g fill="currentColor"><circle cx="40" cy="110" r="4"/><circle cx="170" cy="40" r="4"/><circle cx="110" cy="160" r="4"/><circle cx="240" cy="90" r="4"/></g>
<g font-size="17" font-weight="700" fill="currentColor"><text x="20" y="114">A</text><text x="172" y="28">B</text><text x="92" y="178">C</text><text x="250" y="96">D</text></g>
<text class="sol" x="150" y="207" fill="var(--red)" font-size="14" font-weight="700" text-anchor="middle">CD es AB trasladado</text></svg>`;
F.coordAB=G({r:[-3,3,-2,4],al:'Cuadrícula con los puntos A(−2, 3) y B(1, −1)',it:[
{l:[[-2,3],[1,3]],sol:1,red:1},{l:[[1,3],[1,-1]],sol:1,red:1},
{t:[-0.5,3.45],s:'+3',sol:1,red:1,fs:15},{t:[1.6,1],s:'−4',sol:1,red:1,fs:15},
{v:[[-2,3],[1,-1]],sol:1,red:1},
{p:[-2,3]},{p:[1,-1]},{t:[-2.45,3.4],s:'A'},{t:[1.45,-1.35],s:'B'}]});
F.coord32=G({r:[-1,5,-4,2],al:'Ejes cartesianos con el origen O',it:[
{l:[[0,0],[3,0]],sol:1,red:1},{l:[[3,0],[3,-2]],sol:1,red:1},
{t:[1.5,0.4],s:'3 →',sol:1,red:1,fs:15},{t:[3.75,-1],s:'2 ↓',sol:1,red:1,fs:15},
{v:[[0,0],[3,-2]],sol:1,red:1},{t:[3.4,-2.5],s:'(3, −2)',sol:1,red:1,fs:15},
{p:[0,0]},{t:[-0.4,0.4],s:'O'}]});
F.menos2u=G({r:[-5,3,-3,2],al:'Vector u = (2, 1) dibujado desde el origen',it:[
{v:[[0,0],[2,1]]},{t:[1.1,1.05],s:'u',it:1,fs:18},
{v:[[0,0],[-4,-2]],sol:1,red:1},{t:[-2.3,-1.65],s:'−2u',it:1,sol:1,red:1,fs:18}]});
F.ang45=G({u:52,r:[-1,2,-1,2],al:'Vectores u = (1, 1) y v = (0, 1) desde el origen',it:[
{v:[[0,0],[1,1]]},{v:[[0,0],[0,1]]},{t:[1.2,0.95],s:'u',it:1,fs:18},{t:[-0.25,0.55],s:'v',it:1,fs:18},
{arc:[0.4,45,90],sol:1},{t:[0.27,0.66],s:'45°',sol:1,red:1,fs:14}]});
F.ang135=G({u:52,r:[-2,2,-1,2],al:'Vectores u = (1, 1) y v = (−1, 0) desde el origen',it:[
{v:[[0,0],[1,1]]},{v:[[0,0],[-1,0]]},{t:[1.2,0.95],s:'u',it:1,fs:18},{t:[-1,-0.3],s:'v',it:1,fs:18},
{arc:[0.45,45,180],sol:1},{t:[0.05,0.72],s:'135°',sol:1,red:1,fs:14}]});
Object.assign(F,{sime:`<svg viewBox="0 0 320 190" role="img" aria-label="Punto A(1,2), punto M(3,5) y el simétrico A' desconocido, alineados"><g stroke="var(--soft)" stroke-width="1.2"><line x1="30" y1="175" x2="305" y2="175"/><line x1="40" y1="12" x2="40" y2="185"/></g>
<g font-size="12" fill="var(--soft)"><text x="296" y="189">x</text><text x="46" y="20">y</text><text x="28" y="189">O</text></g>
<line x1="80" y1="139" x2="240" y2="31" stroke="currentColor" stroke-width="2.6"/>
<circle cx="160" cy="85" r="5.5" fill="var(--blue,#1f4fd1)"/>
<circle cx="80" cy="139" r="5.5" fill="var(--red)"/><circle cx="240" cy="31" r="5.5" fill="#fff" stroke="var(--red)" stroke-width="2.5"/>
<g font-size="16" font-weight="700" fill="currentColor"><text x="58" y="163">A(1, 2)</text><text x="172" y="96">M(3, 5)</text><text x="200" y="20">A′(?, ?)</text></g></svg>`,
extremo:`<svg viewBox="0 0 320 190" role="img" aria-label="Segmento AB con A(1,3), punto medio M(4,5) y el extremo B desconocido"><g stroke="var(--soft)" stroke-width="1.2"><line x1="30" y1="170" x2="305" y2="170"/><line x1="40" y1="12" x2="40" y2="180"/></g>
<g font-size="12" fill="var(--soft)"><text x="296" y="185">x</text><text x="46" y="20">y</text><text x="28" y="184">O</text></g>
<line x1="70" y1="113" x2="250" y2="37" stroke="currentColor" stroke-width="2.6"/>
<circle cx="160" cy="75" r="5.5" fill="var(--blue,#1f4fd1)"/>
<circle cx="70" cy="113" r="5.5" fill="var(--red)"/><circle cx="250" cy="37" r="5.5" fill="#fff" stroke="var(--red)" stroke-width="2.5"/>
<g font-size="16" font-weight="700" fill="currentColor"><text x="48" y="138">A(1, 3)</text><text x="150" y="100">M(4, 5)</text><text x="222" y="24">B(?, ?)</text></g></svg>`,
medio:`<svg viewBox="0 0 320 190" role="img" aria-label="Segmento de extremos A(2,6) y B(4,-2) con su punto medio M"><g stroke="var(--soft)" stroke-width="1.2"><line x1="30" y1="132" x2="300" y2="132"/><line x1="40" y1="12" x2="40" y2="182"/></g>
<g font-size="12" fill="var(--soft)"><text x="292" y="148">x</text><text x="46" y="20">y</text><text x="30" y="146">O</text></g>
<line x1="100" y1="36" x2="160" y2="164" stroke="currentColor" stroke-width="2.6"/>
<g stroke="currentColor" stroke-width="2"><line x1="108" y1="72" x2="122" y2="65"/><line x1="138" y1="135" x2="152" y2="128"/></g>
<circle cx="130" cy="100" r="5.5" fill="#fff" stroke="var(--blue,#1f4fd1)" stroke-width="2.5"/>
<g fill="var(--red)"><circle cx="100" cy="36" r="5.5"/><circle cx="160" cy="164" r="5.5"/></g>
<g font-size="16" font-weight="700" fill="currentColor"><text x="110" y="34">A(2, 6)</text><text x="170" y="170">B(4, −2)</text><text x="142" y="104">M(?, ?)</text></g></svg>`,
alin:`<svg viewBox="0 0 320 180" role="img" aria-label="Tres puntos A, B y C en una misma recta, con los vectores AB y BC"><defs><marker id="al" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
<line x1="15" y1="165.8" x2="310" y2="33" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="5 5"/>
<g stroke="currentColor" stroke-width="2.8"><line x1="50" y1="150" x2="146.4" y2="106.6" marker-end="url(#al)"/><line x1="150" y1="105" x2="276.4" y2="48.1" marker-end="url(#al)"/></g>
<g fill="var(--red)"><circle cx="50" cy="150" r="5.5"/><circle cx="150" cy="105" r="5.5"/><circle cx="280" cy="46.5" r="5.5"/></g>
<g font-size="17" font-weight="700" fill="currentColor"><text x="40" y="174">A</text><text x="146" y="130">B</text><text x="282" y="72">C</text></g>
<g font-size="16" font-style="italic" fill="currentColor"><text x="74" y="112">AB</text><text x="196" y="66">BC</text></g>
<g stroke="currentColor" stroke-width="1.3"><path d="M74,97H96M92,94L96.5,97L92,100" fill="none"/><path d="M196,51H218M214,48L218.5,51L214,54" fill="none"/></g></svg>`,
sombraV:`<svg viewBox="0 0 320 190" role="img" aria-label="Vectores u y v con el mismo origen, inclinados; un segmento verde sobre v"><defs><marker id="sv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
<line x1="159.6" y1="34.6" x2="185.6" y2="131.3" stroke="var(--soft)" stroke-width="1.6" stroke-dasharray="5 5"/><path d="M175.9,133.9L173.3,124.2L183,121.6" fill="none" stroke="var(--soft)" stroke-width="1.4"/>
<line x1="60" y1="165" x2="185.6" y2="131.3" stroke="#1f9d55" stroke-width="7" stroke-linecap="round" opacity=".85"/>
<g stroke="currentColor" stroke-width="2.8"><line x1="60" y1="165" x2="280.3" y2="105.9" marker-end="url(#sv)"/><line x1="60" y1="165" x2="158.4" y2="36.2" marker-end="url(#sv)"/></g>
<circle cx="60" cy="165" r="4" fill="currentColor"/>
<g font-size="19" font-weight="700" font-style="italic" fill="currentColor"><text x="262" y="132">v</text><text x="86" y="94">u</text></g></svg>`,
sombraU:`<svg viewBox="0 0 320 190" role="img" aria-label="Vectores u y v con el mismo origen formando un ángulo obtuso; un segmento verde sobre la recta de u, hacia atrás"><defs><marker id="su" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
<line x1="160" y1="130" x2="75" y2="179" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="5 5"/>
<line x1="42.2" y1="75" x2="95.4" y2="167.3" stroke="var(--soft)" stroke-width="1.6" stroke-dasharray="5 5"/><path d="M104.1,162.3L99.1,153.6L90.4,158.6" fill="none" stroke="var(--soft)" stroke-width="1.4"/>
<line x1="160" y1="130" x2="95.4" y2="167.3" stroke="#1f9d55" stroke-width="7" stroke-linecap="round" opacity=".85"/>
<g stroke="currentColor" stroke-width="2.8"><line x1="160" y1="130" x2="279.5" y2="61" marker-end="url(#su)"/><line x1="160" y1="130" x2="44" y2="75.8" marker-end="url(#su)"/></g>
<circle cx="160" cy="130" r="4" fill="currentColor"/>
<g font-size="19" font-weight="700" font-style="italic" fill="currentColor"><text x="258" y="52">u</text><text x="26" y="70">v</text></g></svg>`});
F.proy=`<svg viewBox="0 0 320 180" role="img" aria-label="Vectores u y v con el mismo origen formando un ángulo obtuso"><defs><marker id="pk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
<line class="sol" x1="20" y1="130" x2="150" y2="130" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="5 5"/>
<line class="sol" x1="80" y1="40" x2="80" y2="130" stroke="var(--red)" stroke-width="1.6" stroke-dasharray="4 4"/>
<line class="sol" x1="150" y1="130" x2="80" y2="130" stroke="var(--red)" stroke-width="5" stroke-linecap="round"/>
<g stroke="currentColor" stroke-width="2.8"><line x1="150" y1="130" x2="287" y2="130" marker-end="url(#pk)"/><line x1="150" y1="130" x2="82" y2="43" marker-end="url(#pk)"/></g>
<circle cx="150" cy="130" r="4" fill="currentColor"/>
<g font-size="19" font-weight="700" font-style="italic" fill="currentColor"><text x="270" y="118">v</text><text x="124" y="80">u</text></g>
<text class="sol" x="115" y="155" fill="var(--red)" font-size="14" font-weight="700" text-anchor="middle">proy &lt; 0</text>
<text class="sol" x="115" y="172" fill="var(--red)" font-size="12" text-anchor="middle">la sombra cae hacia el otro lado</text></svg>`;
window.BANCO=window.BANCO||{};
window.BANCO.SdA04={B:B,C:C,S:S,Q:Q,F:F};
})();
