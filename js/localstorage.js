export function save(plants){
    localStorage.setItem("plantes", JSON.stringify(plants));
}

export function recup(){
    return JSON.parse(localStorage.getItem("plantes"))
}