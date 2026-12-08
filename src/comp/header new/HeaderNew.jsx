import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./HeaderNew.scss";
import logo from "../../assets/header/new_logo.png";
import { RxCross2 } from "react-icons/rx";

const HeaderNew = () => {
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // activePath[depth] = key of the open item at that depth.
  // Replaces activeDropdown/activeSubmenu so nesting isn't capped at 2 levels.
  const [activePath, setActivePath] = useState([]);
  const [activeHeader, setActiveHeader] = useState();

  const navItems = [
    {
      id: "services",
      label: "SERVICES",
      to: "/services",
    },
    {
      // id: "technology",
      to: "/technologies",
      label: "TECHNOLOGY",
      // children: [
      //   {
      //     label: "TECHNOLOGY OVERVIEW",
      //     to: "/technologies",
      //   },
      //   {
      //     label: "CBCT 3D IMAGING",
      //     to: "/cbct-3d-machine",
      //   },
      //   {
      //     label: "3D Intra Oral Scanning",
      //     to: "/intra-oral-scanning",
      //   },
      //   {
      //     label: "Dental Lasers",
      //     to: "/dental-lasers",
      //   },
      //   {
      //     label: "GBT Cleaning",
      //     to: "/gbt-cleaning",
      //   },
      //   {
      //     label: "GBT Machine",
      //     to: "/gbt-machine",
      //   },
      //   {
      //     label: "Dental Loupes",
      //     to: "/dental-loupes",
      //   },
      //   {
      //     label: "Conscious Sedation (Laughing Gas)",
      //     to: "/laughing-gas",
      //   },
      // ],
    },
    { label: "OUR WORK", to: "/our-work" },
    { label: "BLOGS", to: "/blogs" },
    { label: "ABOUT US", to: "/about-us" },
    { label: "DENTAL TOURISM", to: "/dental-tourism" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > 80;
      if (shouldShow) {
        setVisible(true);
      } else if (location.pathname === "/blog-details/:blogId") {
        setVisible(true);
      } else {
        setVisible(false);
      }

      if (window.scrollY <= 80 && location.pathname === "/") {
        setMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const closeAll = () => {
    setMobileOpen(false);
    setActivePath([]);
  };

  // Is the item with this key open at this depth?
  // Since we only render a level's items while its parent is already open,
  // activePath's prefix is guaranteed to match — no extra bookkeeping needed.
  const isOpenAt = (depth, key) => activePath[depth] === key;

  // Open/close the item at `depth`. Opening truncates any deeper stale path
  // and replaces it with the new branch; re-clicking the same item closes it.
  const toggleAt = (depth, key) => {
    console.log(depth, key);
    setActivePath((prev) =>
      prev[depth] === key
        ? prev.slice(0, depth)
        : [...prev.slice(0, depth), key],
    );
  };

  // Recursively renders any depth of nested children as submenu panels.
  // depth 0 = top-level nav items (handled by renderTopLevel below),
  // depth >= 1 = everything inside a dropdown, however deeply nested.
  const renderSubmenu = (items, depth) =>
    items.map((item) => {
      const hasChildren =
        Array.isArray(item.children) && item.children.length > 0;
      const key = item.id || item.label;

      if (!hasChildren) {
        return (
          <Link key={key} to={item.to} onClick={closeAll}>
            {item.label}
          </Link>
        );
      }

      const open = isOpenAt(depth, key);

      return (
        <div key={key} className="submenu_item">
          <Link
            type="button"
            to={item.to}
            className="submenu_toggle"
            onMouseEnter={(event) => {
              // event.preventDefault();
              // event.stopPropagation();
              toggleAt(depth, key);
            }}
          >
            {item.label} <span className="caret">▸</span>
            {open && (
              <div className="submenu open">
                <div className="submenu_panel">
                  {renderSubmenu(item.children, depth + 1)}
                </div>
              </div>
            )}
          </Link>
        </div>
      );
    });

  const renderTopLevel = (item, isMobile = false) => {
    const hasChildren =
      Array.isArray(item.children) && item.children.length > 0;
    const isOpen = isOpenAt(0, item.id);

    if (!hasChildren) {
      return (
        <Link
          key={item.label}
          to={item.to}
          className="nav_link"
          onClick={closeAll}
        >
          {item.label}
        </Link>
      );
    }

    if (isMobile) {
      return (
        <div key={item.id} className="nav_item dropdown">
          <Link type="button" onClick={() => toggleAt(0, item.id)}>
            {item.label} <span className="caret">▾</span>
          </Link>
          {isOpen && (
            <div
              className={
                item.id === "technology"
                  ? "dropdown_panel small"
                  : "dropdown_panel"
              }
            >
              <div className="dropdown_column">
                {renderSubmenu(item.children, 1)}
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div
        key={item.id}
        className={`nav_item dropdown ${isOpen ? "open" : ""}`}
      >
        <Link
          type="button"
          onMouseEnter={() => toggleAt(0, item.id)}
          onClick={() => toggleAt(0, item.id)}
        >
          {item.label} <span className="caret">▾</span>
        </Link>
        <div className="dropdown_panel" onMouseLeave={closeAll}>
          <div className="dropdown_column">
            {renderSubmenu(item.children, 1)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <header
      className={visible ? "header_new parent active" : "header_new parent"}
    >
      <div className="header_inner cont">
        <Link to="/" onClick={closeAll} className="logo_link">
          <img src={logo} alt="Denza Dental Center" />
        </Link>

        <div className="main_nav">
          {navItems.map((item) => renderTopLevel(item))}
        </div>

        <div className="header_actions">
          <div
            className="hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
          <a href="tel:+917028131132 " className="phone_link">
            +91 7028 131 132
          </a>
          <Link to="/contact-us" className="book_btn" onClick={closeAll}>
            Book Appointment
          </Link>
        </div>
      </div>

      <div className={mobileOpen ? "mobile_header active_header" : "mobile_header"}>
        <div class="header">
          <img src={logo} alt="" />
          <span class="cross" onClick={()=>setMobileOpen(false)}>
            <RxCross2 />
          </span>
        </div>
       <div class="nav_items">
         {navItems.map((item) => renderTopLevel(item, true))}
       </div>
      </div>
    </header>
  );
};

export default HeaderNew;
