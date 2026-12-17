/*CALENDARIO DICIEMBRE ♡
  Acá podés personalizar las 31 cartitas.
  Cambiá títulos, mensajes y firmas a tu gusto.
*/

const cartas = [
  {
    titulo: "Para empezar diciembre",
    mensaje: "Hoy empieza diciembre y quería hacerte una pequeña sorpresa. Para empezar te quería decir que eres la persona que alegra mis días, eres esa personita que a pesar de que a veces tenemos desacuerdos sigue ahí y la verdad te lo agradezco mucho. Te amo muchote.",
    firma: "Con cariño Mica ♡"
  },
  {
    titulo: "Un recordatorio para el amor de mi vida",
    mensaje: "Nunca te olvides de lo mucho que valés. Te amo demasiado y eres lo más valioso que tengo a parte de mis hijas, perdon pero es la verdad jsjsjs.",
    firma: "Un abrazo a distacia corazon ♡"
  },
  {
    titulo: "Un deseo, para que sepas que me importas",
    mensaje: "Deseo que hoy te pase algo bonito, incluso si es algo chiquito porque por ahi se dice que a veces esas cosas son las que más se recuerdan. Que tengas un bonito dia amor y recuerda que con cada día que pasa te amo mucho más que el dia anterior. ",
    firma: "Con amor tu mujer ♡"
  },
  {
    titulo: "Una pequeña razón para sonreír.",
    mensaje: " Quería que encontraras esta cartita y recordaras lo importante que eres para mí. A veces no hacen falta palabras complicadas para demostrarme tu amor, con decirme que me amas ya se me alegra el día. Simplemente quería recordarte que me encanta hablar contigo, me encanta pasar tiempo con vos, aúnque sea un poquito, y que espero que este mes esté lleno de momentos lindos para los dos. Nunca te olvides de lo mucho que te amo.",
    firma: "♡"
  },
  {
    titulo: "Hoy para vos",
    mensaje: "Esta cartita es una pausa en el día para recordarte que merecés las mejores cosas del mundo.",
    firma: "Amor por las dudas no tengo mucha creatividad jsjsjs ♡"
  },
  {
    titulo: "Un cumplido para el niño más hermoso",
    mensaje: "Cosita hermosa te amo demasiado, ésto es para recordarte lo hermoso que eres y que para mí vos sos el chico más bello de todo el planeta, literalmente sos divino corazón, no hay chico que se compare con vos.",
    firma: "Simplemente el niño de mis ojos ♡"
  },
  {
    titulo: "Un lugar en mi corazón",
    mensaje: "Si pudiera elegir un lugar en el cual debería quedarme, sería a tu lado. Porque entre tantas personas vos sos quien hace que mis días sean más lindos. Me encanta tenerte en mi vida y encontrar en vos tantas razones para que cada día te ame muchote más. Espero que nunca dudes de lo especial que eres para mí.",
    firma: "Con todo mi amor ♡"
  },
  {
    titulo: "Un día especial",
    mensaje: "Cada día tiene algo distinto para ofrecer. Espero que hoy sea un día con distintas cosas que te pongan feliz. Cada día mas cerca de fin de año con momentos lindos y feos pero aún así recuerda que sigues teniendo a tus seres queridos cerca y obviamente también me tienes a mí, la persona que se enamoró totalmente de vos. Aúnque a veces creo que estás loquito pero aún así te amo jsjsjs",
    firma: "Muaaa ♡"
  },
  {
    titulo: "eL MEJOR novio",
    mensaje: "Eres el mejor novio del mundo, nunca dudes de ello, tal vez tendremos nuestros momentos malos pero aún así sigues siendo EL MEJOR NOVIO DEL MUNDO.",
    firma: "Siempre el mejor mi cielo, siempre... ♡"
  },
  {
    titulo: "I love you",
    mensaje: "Eres la personita a la que voy a amar hoy, mañana y el resto de mi vida.",
    firma: "Mi amor por vos durará para siempre ♡"
  },
  {
    titulo: "Un agradecimiento",
    mensaje: "Paso por acá para agradecerte por llegar a mi vida y hacerme tan felíz, eres lo más bonito que me pudo haber pasado.",
    firma: "Te amo musho mi amorcito ♡"
  },
  {
    titulo: "Ya 2 meses de noviosss",
    mensaje: "Hoy cumplimos 2 meses de novios, que bonito jsjs, paso tan rápido el tiempo que de la nada ya era 12 de Diciembre. Felíz 2 meses amor, te amo muchisimo y espero que éstas cartitas estén haciendo tus días un poquito más especiales y bonitos.",
    firma: "A por más meses jsjsjs♡"
  },
  {
    titulo: "For you",
    mensaje: "Te dedico M.A.I., Enamorado tuyo del Cuarteto de Nos en el sentido de que te amo, lo aclaro por las dudas jsjsj y te dedico todas las canciones de amor que existan en el mundo porque cada que las escucho me recuerdan a tí y la verdad se siente hermoso.",
    firma: "Te las dedico para que otra perra no venga a dedicartelas ♡"
  },
  {
    titulo: "Aunque nos quieran separar",
    mensaje: "Aunque la vida quisiera alejarnos, te buscaría una ves más, porque lo que yo siento por vos no es algo que desaparezca cuando las cosas van mal.",
    firma: "Siempre buscaré la manera de estar junto a tí ♡"
  },
  {
    titulo: "Un pequeño secretito no tan secreto",
    mensaje: "Soy muy celosa y  VECES me dan celos tus amigos porque me robar el tiempo que tú deberías de usar para jugar o hablar conmigo.",
    firma: "Un pequeño chisme, es para llenar las cartitas amor jsjsjs ♡"
  },
  {
    titulo: "Un recuerdo",
    mensaje: "Recuerdo que el primer día que me pasaste una foto tuya fue como ver la luna, veía algo tan hermoso que no podía apartar la mirada, me pareciste tan hermoso que puse la foto en destacados así era más facil encontrarla jsjsjs.",
    firma: "Mis ojos vieron al amor de mi vida ♡"
  },
  {
    titulo: "Te quiero mucho",
    mensaje: "¿Como no quererte? Si por vos mis ojitos volvieron a brillar, mi corazoncito volvio a sentirse felíz, cambié mi forma de solucionar las cosas, cambié mis actitudes y todo fue gracias a vos. Vos fuiste la persona que me hizo querer cambiar para no perderte, te amo con toda mi alma.",
    firma: "Hay mil razones para quererte y amarte ♡"
  },
  {
    titulo: "Siempre estaré al pendiente de tí",
    mensaje: "A pesar de estar ocupada, a pesar de estar haciendo mil cosas siempre pero siempre tratare de contestarte los mensajes en el menor tiempo posible, mientras tenga mi celular a disposicion todo es posible.",
    firma: "♡"
  },
  {
    titulo: "Razónes por las que te amooo",
    mensaje: "Eres muy simpático, gracioso, sabes entablar conversación y aunque tus chistes a veces no me hagan reír son una de las cosas que tambien me enamoraron de tí, seguimos con la razones, eres un chico muy comprensivo, me das mi espacio, te preocupas por mí, me dices cosas randoms que me hacen reir jsjsjs, y bueno, muchas cosas más pero para eso tendrias que preguntarme, TE AMOOO. ",
    firma: "♡"
  },
  {
    titulo: "Si mil veces me preguntan por el amor de mi vida",
    mensaje: "Mil veces les diré que el amor de mi vida eres tú.",
    firma: "Lo dire las veces que sean necesarias ♡"
  },
  {
    titulo: "Mi corazón de pollito",
    mensaje: "Otra cartita más jsjsjs, mi corazoncito de pollo te ama mucho mi principe, te ama demasiado, muchísimo y estoy segura que nunca dejará de amarte.",
    firma: "Muaaa, te amooo ♡"
  },
  {
    titulo: "El tiempo contigo",
    mensaje: "Adoro pasar tiempo contigo a pesar de ser atraves de una pantalla, a pesar de que sea por un rato, a pesar de que a veces no sepamos de que hablar jsjs, aprecio mucho pasar tiempo contigo y quiero seguir pasando esos momentos.",
    firma: "Nunca me aburriré de pasar tiempo contigo ♡"
  },
  {
    titulo: "My moon",
    mensaje: "Yo siempre preferí la noche, por eso para mí eres como la luna, porque solo vos puedes iluminar mi oscuridad. Desde el primer día decidí que tu serías mi luna, que vos serías esa luna que aunque estuviera rodeada de miles de estrellas siempre la miraría.",
    firma: "Mi luna por siempre ♡"
  },
  {
    titulo: "Feliz Noche Buena",
    mensaje: "Feliz Noche Buena corazon, que la pases bien con tu familia y amigos, come bien y disfruta del momento. Te adorooo",
    firma: "♡"
  },
  {
    titulo: "Felíz Navidad",
    mensaje: "Felíz Navidad mi amor, espero que tengas un bonito día y que la pases bien bonito con tu familia, te deseo lo mejor mi niño y recuerda que te amo demasiadooo.",
    firma: "Te amo muchísimo ♡"
  },
  {
    titulo: "Te pertenezco",
    mensaje: "Puede ser que yo no sea lo que tu esperabas pero tú lo eres todo para mi y decidí que yo te pertenecería por el resto de mi vida, te guste o no jsjsjs.",
    firma: "Me enloqueces mi amor ♡"
  },
  {
    titulo: "No soy perfecta",
    mensaje: "No soy perfecta pero por tí haría lo que sea para poder ser perfecta para vos, con tal de hacerte feliz hago lo imposible posible.",
    firma: "Lo que sea ♡"
  },
  {
    titulo: "Las palaras se quedan cortas",
    mensaje: "Lindo se queda corto cuando se trata de tí... Porque eres hermoso, bello, divino, maravilloso y único.",
    firma: "Y muchas otras cosas mas jsjsjs ♡"
  },
  {
    titulo: "Recordatorio",
    mensaje: "Tal vez no me sepa expresar bien pero si se que eres el niño con el que quiero estar y amar por el resto de mi vida.",
    firma: "Hasta el fin de mis tiempos ♡"
  },
  {
    titulo: "Ya últimos dos días jsjsjs",
    mensaje: "Muchas gracias por abrir cada cartita amor, te lo agradezco mucho, ya se termina el año y espero tener un muy buen comienzo de año contigo, te amo con todo mi corazoncito MUAAA.",
    firma: "Con todo mi amor ♡"
  },
  {
    titulo: "Mrd de fin de año",
    mensaje: "Dudo que leas esto pero si lo estás leyendo es porque tuviste el valor de seguir leyendo algo de una persona que te amó con toda su alma... Desbloqueo todo ya q no me sirve de nada tenerlo acá sin q hayas leído lo demás, también nisiquiera ibas a terminar de leer, al pedo, nomás quería dejar algo en éste calendario ya q para algo lo hice...Al final de todo me enteré q tú eres así y también q en realidad no me amabas, comprendí q solo fuí algo q capaz te ayudó a olvidarte de cosas q no querías recordar, comprendí q tú solo me decías q me amabas porq yo hacía lo mismo, la única diferencia fué q yo si te amaba de verdad y aunq vos no pasaras tiempo conmigo o a veces no hablabamos mucho yo te seguía esperando, te daba tu tiempo, estaba totalmente decidida a q tú y yo fueramos para siempre, cueste lo q cueste, evité tratar de alejarme de tí por cosas sin importancia, evité tratarte seco de la nada, evité q te sintieras mal por mis actitudes malas y ¿Así me pagas? Tiraste todo a la basura, me hubieras dicho desde un principio q no eras capaz de amarme, q no podías forzar algo q no se daba, CAMBIÉ POR TÍ, cambié para no perderte y de todos modos sucedio... Se supone q cuando uno ama a otra persona hace lo q esté a su alcance para q no se separen, pero bueno, el destino lo quiso así. Ahora yo me pregunto como mrd crees q quedé yo? Pensaste q me hacías un favor? Si pensaste eso estabas muy equivocado porq literalmente rompiste toda emperanza q quedaba en mí, recuerdo cuando decías q yo era el amor de tu vida, q me amabas, q me querías, q me amabas con toda tu alma, TODA ESA MRD TERMINÓ SIENDO UN PUTA MENTIRA, pero bueno, espero no volver a cruzarme contigo ya q dudo q yo te hable con normalidad de nuevo... Gracias por todo y por nada.",
    firma: "Lamento decir q al parecer hubiera preferido no conocerte...Mis ilusiones con tener un futuro contigo se hicieron polvo así q nada, cagada."
  }
];

// Elementos del HTML
const calendar = document.getElementById("calendar");
const modal = document.getElementById("letterModal");
const closeButton = document.getElementById("closeModal");

const letterDate = document.getElementById("letterDate");
const letterTitle = document.getElementById("letterTitle");
const letterMessage = document.getElementById("letterMessage");
const letterSignature = document.getElementById("letterSignature");

// Crear los 31 días
for (let day = 1; day <= 31; day++) {

  const button = document.createElement("button");

  button.className = "day-card";
  button.type = "button";

  button.setAttribute(
    "aria-label",
    `Abrir la carta del día ${day}`
  );

  button.innerHTML = `
    <span class="day-number">${day}</span>
    <span class="envelope">✉</span>
  `;

  // Obtener la fecha actual
  const hoy = new Date();
  const mesActual = hoy.getMonth(); // Diciembre = 11
  const diaActual = hoy.getDate();

  // Solo se desbloquea durante diciembre
  // y únicamente hasta el día actual
  // Todas las cartas están desbloqueadas
const desbloqueado = true;

if (!desbloqueado) {
    button.disabled = true;
    button.classList.add("bloqueado");
}

  // Abrir la carta solamente si está desbloqueada
  button.addEventListener("click", () => {

    if (!button.disabled) {
      openLetter(day);
    }

  });

  calendar.appendChild(button);
}

// Abrir una cartita
function openLetter(day) {

  const carta = cartas[day - 1] || {
    titulo: "Una cartita para vos",
    mensaje: "Todavía no escribiste el mensaje de este día.",
    firma: "♡"
  };

  letterDate.textContent = `${day} de diciembre`;
  letterTitle.textContent = carta.titulo;
  letterMessage.textContent = carta.mensaje;
  letterSignature.textContent = carta.firma;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  closeButton.focus();
}

// Cerrar una cartita
function closeLetter() {

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

}

// Botón para cerrar
closeButton.addEventListener("click", closeLetter);

// Cerrar al tocar fuera de la carta
modal.addEventListener("click", (event) => {

  if (event.target.dataset.close === "true") {
    closeLetter();
  }

});

// Cerrar presionando ESC
document.addEventListener("keydown", (event) => {

  if (
    event.key === "Escape" &&
    modal.classList.contains("open")
  ) {
    closeLetter();
  }

});s
