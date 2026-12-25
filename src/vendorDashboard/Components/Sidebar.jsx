
import React from "react";

const Sidebar = ({
    showaddFirmHandler,
    showaddProductHandler,
    showallproductsHandler,
    showFirmTitle
}) => {
    return (
        <aside className="sideBarSection">
            <ul>
                {showFirmTitle && (
                    <li>
                        <button type="button" onClick={showaddFirmHandler}>
                            Add Firm
                        </button>
                    </li>
                )}

                <li>
                    <button type="button" onClick={showaddProductHandler}>
                        Add Product
                    </button>
                </li>

                <li>
                    <button type="button" onClick={showallproductsHandler}>
                        All Products
                    </button>
                </li>
            </ul>
        </aside>
    );
};

export default Sidebar;