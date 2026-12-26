import React from "react";

// import data of simulators
import dataSim from "../data/data.json";

import SimDescriptor from "../components/SimDescriptor";

// Styles
import "../styles/TabsView.css";

export default function SimModern() {
  return (
    <div className="TabFrame-pane tab-pane-right">
      <div className="TabFrame-pane tab-pane-right-content">
        <div className="SimFrame">
          <div className="Simulators-pane">
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion GL_20261"
                pathUrl={dataSim.simGrLe20261.path}
                imgDir={dataSim.simGrLe20261.icon}
                title={dataSim.simGrLe20261.title}
                abstract={dataSim.simGrLe20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion KG_20262"
                pathUrl={dataSim.simKeGe20262.path}
                imgDir={dataSim.simKeGe20262.icon}
                title={dataSim.simKeGe20262.title}
                abstract={dataSim.simKeGe20262.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion EP_20262"
                pathUrl={dataSim.simEnPh20262.path}
                imgDir={dataSim.simEnPh20262.icon}
                title={dataSim.simEnPh20262.title}
                abstract={dataSim.simEnPh20262.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion SL_20261"
                pathUrl={dataSim.simStLi20261.path}
                imgDir={dataSim.simStLi20261.icon}
                title={dataSim.simStLi20261.title}
                abstract={dataSim.simStLi20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion SG_20252"
                pathUrl={dataSim.simStGe20252.path}
                imgDir={dataSim.simStGe20252.icon}
                title={dataSim.simStGe20252.title}
                abstract={dataSim.simStGe20252.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion NR_20251"
                pathUrl={dataSim.simNuRe20251.path}
                imgDir={dataSim.simNuRe20251.icon}
                title={dataSim.simNuRe20251.title}
                abstract={dataSim.simNuRe20251.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion TD_20241"
                pathUrl={dataSim.simTiDi20241.path}
                imgDir={dataSim.simTiDi20241.icon}
                title={dataSim.simTiDi20241.title}
                abstract={dataSim.simTiDi20241.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion NR_20241"
                pathUrl={dataSim.simNuRe20241.path}
                imgDir={dataSim.simNuRe20241.icon}
                title={dataSim.simNuRe20241.title}
                abstract={dataSim.simNuRe20241.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion BB"
                pathUrl={dataSim.simBlBo.path}
                imgDir={dataSim.simBlBo.icon}
                title={dataSim.simBlBo.title}
                abstract={dataSim.simBlBo.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion QA_20232"
                pathUrl={dataSim.simQuAr20232.path}
                imgDir={dataSim.simQuAr20232.icon}
                title={dataSim.simQuAr20232.title}
                abstract={dataSim.simQuAr20232.abst}
              />
            </div>
          </div>
        </div>

        <div className="SimFrame">
          <div className="Simulators-pane">
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion DC_20261"
                pathUrl={dataSim.simDyCa20261.path}
                imgDir={dataSim.simDyCa20261.icon}
                title={dataSim.simDyCa20261.title}
                abstract={dataSim.simDyCa20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion VM_20261"
                pathUrl={dataSim.simVoMu20261.path}
                imgDir={dataSim.simVoMu20261.icon}
                title={dataSim.simVoMu20261.title}
                abstract={dataSim.simVoMu20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion DG_20262"
                pathUrl={dataSim.simDiGe20262.path}
                imgDir={dataSim.simDiGe20262.icon}
                title={dataSim.simDiGe20262.title}
                abstract={dataSim.simDiGe20262.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion LD_20262"
                pathUrl={dataSim.simLePh20262.path}
                imgDir={dataSim.simLePh20262.icon}
                title={dataSim.simLePh20262.title}
                abstract={dataSim.simLePh20262.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion SG2_20252"
                pathUrl={dataSim.simStG220252.path}
                imgDir={dataSim.simStG220252.icon}
                title={dataSim.simStG220252.title}
                abstract={dataSim.simStG220252.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion SC_20252"
                pathUrl={dataSim.simCoSy20252.path}
                imgDir={dataSim.simCoSy20252.icon}
                title={dataSim.simCoSy20252.title}
                abstract={dataSim.simCoSy20252.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion JC_20242"
                pathUrl={dataSim.simJaCu20242.path}
                imgDir={dataSim.simJaCu20242.icon}
                title={dataSim.simJaCu20242.title}
                abstract={dataSim.simJaCu20242.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion TE_20241"
                pathUrl={dataSim.simTuEf20241.path}
                imgDir={dataSim.simTuEf20241.icon}
                title={dataSim.simTuEf20241.title}
                abstract={dataSim.simTuEf20241.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion HA_20231"
                pathUrl={dataSim.simHyAt20231.path}
                imgDir={dataSim.simHyAt20231.icon}
                title={dataSim.simHyAt20231.title}
                abstract={dataSim.simHyAt20231.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion RD_20232"
                pathUrl={dataSim.simRaDe20232.path}
                imgDir={dataSim.simRaDe20232.icon}
                title={dataSim.simRaDe20232.title}
                abstract={dataSim.simRaDe20232.abst}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
