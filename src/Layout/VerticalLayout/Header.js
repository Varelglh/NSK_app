import React from "react";
import { Link } from "react-router-dom";
import FeatherIcon from "feather-icons-react";
import { useDispatch } from "react-redux";
import {
  changeTheme,
  changeSidebarType,
  changeTopbarTheme,
} from "../../store/actions";
import { themeModeTypes, leftSidebarTypes } from "../../constants/layout";

import logoNSK from "../../assets/images/logo-NSK.svg";
import ProfileMenu from "../../components/Common/TopbarDropdown/ProfileMenu";

const Header = ({ themeMode }) => {
  const mode =
    themeMode === themeModeTypes["DARK"]
      ? themeModeTypes["LIGHT"]
      : themeModeTypes["DARK"];

  const dispatch = useDispatch();

  function tToggle() {
    var body = document.body;
    if (window.screen.width <= 998) {
      body.classList.toggle("sidebar-enable");
    } else {
      body.classList.toggle("sidebar-enable");
      body.classList.toggle("vertical-collpsed");
      dispatch(changeSidebarType(leftSidebarTypes.DEFAULT));
    }
  }

  return (
    <React.Fragment>
      <header id="page-topbar" className="isvertical-topbar">
        <div className="navbar-header">
          <div className="d-flex">
            <div className="navbar-brand-box">
              <Link to="/" className="logo logo-dark">
                <span className="logo-sm">
                  <img src={logoNSK} alt="" height="22" />
                </span>
                <span className="logo-lg">
                  <img src={logoNSK} alt="" height="22" />{" "}
                  <span className="logo-txt">NSK</span>
                </span>
              </Link>

              <Link to="/" className="logo logo-light">
                <span className="logo-sm">
                  <img src={logoNSK} alt="" height="22" />
                </span>
                <span className="logo-lg">
                  <img src={logoNSK} alt="" height="22" />{" "}
                  <span className="logo-txt">NSK</span>
                </span>
              </Link>
            </div>

            <button
              type="button"
              className="btn btn-sm px-3 font-size-16 header-item vertical-menu-btn"
              onClick={() => {
                tToggle();
              }}
            >
              <i className="fa fa-fw fa-bars"></i>
            </button>
          </div>

          <div className="d-flex">
            <div className="dropdown d-none d-sm-inline-block">
              <button
                onClick={() => {
                  dispatch(changeTheme(mode));
                  dispatch(changeTopbarTheme(mode));
                }}
                type="button"
                className="btn header-item"
              >
                {themeMode === themeModeTypes["DARK"] ? (
                  <FeatherIcon
                    icon="moon"
                    className="icon-sm layout-mode-dark"
                  />
                ) : (
                  <FeatherIcon
                    icon="sun"
                    className="icon-sm layout-mode-light"
                  />
                )}
              </button>
            </div>
            <ProfileMenu />
          </div>
        </div>
      </header>
    </React.Fragment>
  );
};

export default Header;
