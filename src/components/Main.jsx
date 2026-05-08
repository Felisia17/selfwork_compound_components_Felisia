import List from "./List.jsx";


export default function Main({children}){
    return(
        <>
            <main>
               {children}
            </main>
        </>
    )
}

Main.List = List;
