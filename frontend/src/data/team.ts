export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  video: string;
  bio: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Calamarino Elegante",
    role: "Director Ejecutivo",
    image: "https://i.pinimg.com/736x/c1/c1/91/c1c191ee885df6634c8160525e886b91.jpg",
    video: "https://www.youtube.com/watch?v=SArY66eY0qU",
    bio: "Más de 15 años liderando proyectos de innovación social y desarrollo sostenible. Dedicada a construir un ecosistema inclusivo donde el potencial de cada persona puede ser alcanzado."
  },
  {
    id: 2,
    name: "Señor x",
    role: "Coordinadora Administrativa Financiera",
    image: "https://i1.sndcdn.com/avatars-nWyUazpEQrlKCFCR-qAc9Pg-t1080x1080.jpg",
    video: "https://youtu.be/htV29JrMXmA?si=6OaZfgx0bM8IKjlS",
    bio: "Especialista en metodologías educativas y formación de jóvenes talentos. Apasionada por el empoderamiento juvenil a través de oportunidades tangibles."
  },
  {
    id: 3,
    name: "Elon Musk",
    role: "Líder de Sostenibilidad",
    image: "https://assets.weforum.org/sf_account/image/SU7jY2MYK0Qaj6IgY6e0hXgO4LBYNB6qKxy9f-cr8KU.jpg",
    video: "https://youtu.be/6sUwRiIncKU?si=QgYGYVpj-ZqU4wHa",
    bio: "Ambientalista apasionado por crear comunidades más verdes y conscientes. Gestiona proyectos que combinan el cuidado medioambiental con el desarrollo social."
  },
  {
    id: 4,
    name: "Tony Stark",
    role: "Tics",
    image: "https://static.wikia.nocookie.net/the-avengers/images/8/8c/Tony_Stark.jpg/revision/latest?cb=20130226172104&path-prefix=es",
    video: "https://youtu.be/6sUwRiIncKU?si=QgYGYVpj-ZqU4wHa",
    bio: "Experto en relaciones interinstitucionales, tecnologías de la información y captación de fondos para ONGs. Su trabajo es clave para mantener nuestra infraestructura tecnológica."
  },
  {
    id: 5,
    name: "Bill Gates",
    role: "Gestión de Proyectos",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFB28DnJmOuwC8kiGdd36bHZHT2dpYHwywP_6hnGLB3p-QrfZhic8icBM&s=10",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    bio: "Especialista en la planificación y ejecución de programas sociales orientados al fortalecimiento de emprendimientos locales."
  },
  {
    id: 6,
    name: "Jeff Bezos",
    role: "Comunicación y Relaciones Públicas",
    image: "https://media.gq.com.mx/photos/6861912dcf12eb3dfaa2afd1/16:9/w_2560%2Cc_limit/Jeff%2520Bezos%2520(1).jpg",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    bio: "Encargado de transmitir nuestra misión a la sociedad y fortalecer el vínculo con los diferentes actores comunitarios y donantes."
  }
];
