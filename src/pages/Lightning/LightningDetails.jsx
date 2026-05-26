import React from "react";
import "../../styles/css/lighting.css";
import light from "../../assets/litning/light1.png";
import Risk from "../../assets/litning/lightning.png";
import striker from "../../assets/litning/striker.png";
import Area from "../../assets/litning/area.jpg";
import Rain from "../../assets/litning/rain.jpg";

export default function LightningDetails() {
  return (
    <div className="lighting-container">
      <div className="fle">
        <img className="photo" src={Rain} alt="Rain" />
        <div className="text-container">
          <h2 className="topic">Research & Development</h2>
          <p className="para">
            The procedure for calculating the risk factors is As one of the
            leading companies in the field of lightning protection, TOPBAS has
            invested heavily in field and laboratory testing as part of its
            ongoing commitment to research and development. The diversity of
            technical profiles makes our R&D department a perfectly articulated
            multidisciplinary team, capable of facing any technological or
            research project in our field. Our top priority is to supply safe
            and effective products, technologically innovative, with the highest
            manufacturing quality that exceed the requirements of national and
            international regulations.
          </p>
        </div>
      </div>

      <div className="fle1">
        <div className="text-container">
          <h2 className="topic">Risk Assessment</h2>
          <p className="para">
            The procedure for calculating the risk factors is described in
            Lightning Protection Standards. The result determines the need for
            installing a Lightning Protection System and its degree of security.
            The risk assessment compares the expected lightning incidence with
            the assumed probability of lightning strike on the structure.
            <br />
            <br />
            The rate between these two factors indicates which Lightning
            Protection System is needed and the security grade. This value
            depends on several tabulated factors, such as structure type and its
            contents and sometimes other considerations may be taken into account,
            improving the protection level over the risk calculations.
          </p>
        </div>
        <img className="photo" src={Risk} alt="Risk" />
      </div>

      <div className="fle">
        <img className="photo" src={striker} alt="Striker" />
        <div className="text-container">
          <h2 className="topic">Lightning Protection</h2>
          <ul className="font">
            <li>Any installation or machinery that is used for working</li>
            <li>Large concentrations of people</li>
            <li>Continuity needs in production or public services</li>
            <li>Areas with high lightning density</li>
            <li>Very high or isolated buildings or infrastructure</li>
            <li>Buildings containing explosive or inflammable materials</li>
            <li>Building containing irreplaceable heritage</li>
          </ul>
        </div>
      </div>

      <div className="fle1">
        <div className="text-container">
          <h2 className="topic">Area of protection</h2>
          <p className="para">
            The device is designed to count and record the lightning strikes
            captured by lightning protection systems such as ESE lightning rods,
            simple capturing rods, and the cage method. The lightning counter is
            necessary to determine whether the lightning rod received any
            lightning strikes.
            <br />
            <br />
            The counter is connected to the down conductor of the lightning
            arrester and therefore it detects the electromagnetic field caused
            by lightning discharge current, and it counts each strike and shows
            it by way of the number display. With the help of the lightning
            counter, the customer can follow the number of lightning strikes
            arrested by your system. It does not require any additional power
            supply for its operation.
          </p>
        </div>
        <img className="photo" src={Area} alt="Area" />
      </div>
    </div>
  );
}
