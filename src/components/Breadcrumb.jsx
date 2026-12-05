import { Link } from "react-router-dom";
import Store from "../store/Store";

function Breadcrumb() {
    const breadcrumb = Store((s) => s.breadcrumb);

    return (
        <ol className="breadcrumb">
            {breadcrumb.map((item, index) => {
                const isLast = index === breadcrumb.length - 1;

                if (isLast || !item.to) {
                    return <li key={index} className="active">{item.label}</li>;
                }
                return (
                    <li key={index}>
                        <Link to={item.to}>{item.label}</Link>
                    </li>
                );
            })}
        </ol>
    );
}

export default Breadcrumb