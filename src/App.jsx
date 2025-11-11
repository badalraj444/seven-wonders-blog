import Navbar from "./components/Navbar";
import Wonder from "./components/wonder";
import wondersData from "./constants/wondersData";
export default function App() {
  return (
    <div>
      <Navbar>
        <div className="mx-auto md:mx-[100px] lg:mx-[200px] flex flex-col items-center gap-6 min-h-screen p-7">
       <h1 className="font-bold underline text-2xl md:text-3xl lg:text-5xl break-all">7 Wonders of The World!</h1>
       <p className="text-xl font-serif">From ancient ruins to towering monuments, the Seven Wonders of the World represent humanity's greatest architectural achievements.</p>
       <img className="object-contain md:object-cover lg:h-[500px]" src="https://cdn.thecollector.com/wp-content/uploads/2021/12/seven-wonder-world-christ-statue-colosseum-great-wall.jpg?width=2560&height=1440&quality=100&dpr=2" alt="7 wonders"/>
       <p className="text-xl font-serif">The list of the original seven wonders of the world was made more than 2000 years ago by adventurous Hellenic travelers who marveled at the world’s most incredible man-made constructions. Since then, most of the wonders in the original list have been destroyed, aside from the Great Pyramid of Giza. In 2001, Swiss-born Canadian filmmaker Bernard Weber set up the New7Wonders Foundation to find a new seven wonders of the world for the modern era, asking members of the public to participate in a global vote. After months of deliberating, debating, and shortlists, these are the impressive architectural feats that made the final cut.</p>
       {
        wondersData.map((wonder) => {
          return (
<Wonder name={wonder.name} lnk={wonder.img} desc={wonder.desc}/>
          )
            
        })
       }
      </div>
      </Navbar>
    </div>
  );
}
