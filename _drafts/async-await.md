---
layout: post
title: De los callbacks a async/await en JavaScript
description: En JavaScript la programación asíncrona comenzó con callbacks, tras ellos llegaron las promesas y, por fin, con ES7 apareció async/await.
excerpt: En JavaScript la programación asíncrona comenzó con callbacks, tras ellos llegaron las promesas y, por fin, con ES7 apareció async/await. En este artículo repaso cómo evoluciona el código utilizando las tres técnicas para realizar el mismo proceso.
image: "/images/2017-10/async-await.png"
tags: [javascript, async/await, patterns, es7]
---

## Funciones de primera clase o de orden superior

Una función de primera clase o de orden superior es una función que cumple una de estas dos condiciones:

1. Acepta como parámetro de entrada una o más funciones
2. Devuelve una función como resultado

Esta es una de las bases de la programación funcional donde las funciones son consideradas &laquo;ciudadanos de primera clase&raquo;.

## Programación secuencial

Cuando comenzamos a programar, el primer paradigma que aprendemos es el de programación secuencial (o síncrona), donde cada sentencia del programa que escribimos no se ejecuta hasta que la inmediatamente anterior ha terminado. Por ejemplo, si escribimos en JavaScript estas tres sentencias:

```JavaScript
console.log('Primera sentencia');
console.log('Segunda sentencia');
console.log('Tercera sentencia');
```

El resultado que obtendremos en la consola al ejecutar nuestro programa será el esperado.

```bash
Primera sentencia
Segunda sentencia
Tercera sentencia
```

El problema surge cuando, por ejemplo, una de las sentencias necesite un tiempo de espera largo. Si las sentencias que vienen detrás no dependen de su resultado, las estaremos haciendo esperar de forma innecesaria. Por ejemplo, supongamos que tenemos el siguiente fragmento de código:

```JavaScript
function realizarCalculo() {
    const a = obtenerValorA(); // tiempo de respuesta 100ms
    const b = obtenerValorB(); // tiempo de respuesta 200ms
    const c = obtenerValorC(); // tiempo de respuesta 300ms

    return a + b + c;
}
```

Según el funcionamiento de la programación secuencial, para obtener el valor de `b`, el programa espera el resultado de `a` y, para obtener el valor de `c`, espera al resultado de `b`, es decir, la ejecución de esta función costaría un total de 600ms.

## Programación asíncrona al rescate

En la programación asíncrona, las sentencias de nuestro programa no se ejecutan necesariamente una tras otra. En la función `realizarCalculo`, la obtención de cada uno de los valores es independiente de los otros. Por tanto, si se lanzasen las tres sentencias en paralelo, el tiempo de respuesta de la función sería igual al tiempo mayor de cada una de las operaciones que, en este caso, es de 300ms; es decir, reduciríamos el tiempo a la mitad.

Veamos cómo puede realizarse esto en JavaScript, primero con un ejemplo básico. En JavaScript existe una función `setTimeOut()` que permite ejecutar una función tras un tiempo determinado de espera, pero sin interrumpir el flujo de nuestro programa, es decir, es asíncrono. Veamos qué ocurre si lo aplicamos a la segunda sentencia de nuestro primer programa.

```JavaScript
console.log('Primera sentencia');
setTimeOut(() => { console.log('Segunda sentencia'); }, 300);
console.log('Tercera sentencia');
```

En esta ocasión el resultado de ejecutar el código es:

```bash
Primera sentencia
Tercera sentencia
Segunda sentencia
```

¿Por qué? Bien, como decía es una función asíncrona:

1. Primero se imprime "Primera sentencia"
2. setTimeOut le pide a nuestro motor de JavaScript que espere 300ms antes de imprimir "Segunda sentencia", pero que siga ejecutando el programa mientras espera.
3. Se imprime "Tercera sentencia"
4. Después de 300ms, el motor de JavaScript imprime "Segunda sentencia"



## Referencias

http://nikgrozev.com/2017/10/01/async-await/
https://tutorialzine.com/2017/07/javascript-async-await-explained
https://medium.freecodecamp.org/javascript-from-callbacks-to-async-await-1cc090ddad99