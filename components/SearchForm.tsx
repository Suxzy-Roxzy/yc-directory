import Form from "next/form";
import SearchFormReset from "./SearchFormReset";
import { Search } from "lucide-react";

const Searchform = ({query}: {query?: string}) => {
    

    return (
        <Form action="/" className="search-form">
            <input

                name="query"
                className="search-input"
                placeholder="Search Startups"
                defaultValue={query}

            />
            {query && <SearchFormReset />}
            <button type="submit" className="search-btn text-white">
                <Search className="size-5"/>
            </button>
        </Form>
    );
};

export default Searchform;