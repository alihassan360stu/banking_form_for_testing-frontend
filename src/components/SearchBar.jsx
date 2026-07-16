export default function SearchBar({search,setSearch}){


return (

<input

type="text"

className="form-control"

placeholder="Search Name, CNIC, Mobile..."

value={search}

onChange={
(e)=>setSearch(e.target.value)
}

/>

)


}