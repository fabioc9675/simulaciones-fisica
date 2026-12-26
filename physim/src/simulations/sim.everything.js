import React from "react";

// import data of simulators
import dataSim from "../data/data.json";

import SimDescriptor from "../components/SimDescriptor";

// Styles
import "../styles/TabsView.css";

export default function SimEverything() {
  return (
    <div className="TabFrame-pane tab-pane-right">
      <div className="TabFrame-pane tab-pane-right-content">
        <div className="SimFrame">
          <div className="Simulators-pane">
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion LT_20261"
                pathUrl={dataSim.simLaTo20261.path}
                imgDir={dataSim.simLaTo20261.icon}
                title={dataSim.simLaTo20261.title}
                abstract={dataSim.simLaTo20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion CE_20261"
                pathUrl={dataSim.simCoEf20261.path}
                imgDir={dataSim.simCoEf20261.icon}
                title={dataSim.simCoEf20261.title}
                abstract={dataSim.simCoEf20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion BB_20261"
                pathUrl={dataSim.simBuBi20261.path}
                imgDir={dataSim.simBuBi20261.icon}
                title={dataSim.simBuBi20261.title}
                abstract={dataSim.simBuBi20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion LP_20261"
                pathUrl={dataSim.simLaPo20261.path}
                imgDir={dataSim.simLaPo20261.icon}
                title={dataSim.simLaPo20261.title}
                abstract={dataSim.simLaPo20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion RH_20261"
                pathUrl={dataSim.simRaHe20261.path}
                imgDir={dataSim.simRaHe20261.icon}
                title={dataSim.simRaHe20261.title}
                abstract={dataSim.simRaHe20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion GP_20261"
                pathUrl={dataSim.simGaPu20261.path}
                imgDir={dataSim.simGaPu20261.icon}
                title={dataSim.simGaPu20261.title}
                abstract={dataSim.simGaPu20261.abst}
              />
            </div>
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
                buttonLabel="Simulacion GL_20261"
                pathUrl={dataSim.simGrLe20261.path}
                imgDir={dataSim.simGrLe20261.icon}
                title={dataSim.simGrLe20261.title}
                abstract={dataSim.simGrLe20261.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion GB_20261"
                pathUrl={dataSim.simGaBo20261.path}
                imgDir={dataSim.simGaBo20261.icon}
                title={dataSim.simGaBo20261.title}
                abstract={dataSim.simGaBo20261.abst}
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
                buttonLabel="Simulacion PI_20261"
                pathUrl={dataSim.simPoIn20261.path}
                imgDir={dataSim.simPoIn20261.icon}
                title={dataSim.simPoIn20261.title}
                abstract={dataSim.simPoIn20261.abst}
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
                buttonLabel="Simulacion DG_20262"
                pathUrl={dataSim.simDiGe20262.path}
                imgDir={dataSim.simDiGe20262.icon}
                title={dataSim.simDiGe20262.title}
                abstract={dataSim.simDiGe20262.abst}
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
                buttonLabel="Simulacion LD_20262"
                pathUrl={dataSim.simLePh20262.path}
                imgDir={dataSim.simLePh20262.icon}
                title={dataSim.simLePh20262.title}
                abstract={dataSim.simLePh20262.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion EF_20262"
                pathUrl={dataSim.simElFi20262.path}
                imgDir={dataSim.simElFi20262.icon}
                title={dataSim.simElFi20262.title}
                abstract={dataSim.simElFi20262.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion FD_20262"
                pathUrl={dataSim.simFrDi20262.path}
                imgDir={dataSim.simFrDi20262.icon}
                title={dataSim.simFrDi20262.title}
                abstract={dataSim.simFrDi20262.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion RL_20261"
                pathUrl={dataSim.simRoLa20261.path}
                imgDir={dataSim.simRoLa20261.icon}
                title={dataSim.simRoLa20261.title}
                abstract={dataSim.simRoLa20261.abst}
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
                buttonLabel="Simulacion ET"
                pathUrl={dataSim.simEnTr.path}
                imgDir={dataSim.simEnTr.icon}
                title={dataSim.simEnTr.title}
                abstract={dataSim.simEnTr.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion IG"
                pathUrl={dataSim.simIdGa.path}
                imgDir={dataSim.simIdGa.icon}
                title={dataSim.simIdGa.title}
                abstract={dataSim.simIdGa.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion LV"
                pathUrl={dataSim.simLoVo.path}
                imgDir={dataSim.simLoVo.icon}
                title={dataSim.simLoVo.title}
                abstract={dataSim.simLoVo.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion SP"
                pathUrl={dataSim.simSiPe.path}
                imgDir={dataSim.simSiPe.icon}
                title={dataSim.simSiPe.title}
                abstract={dataSim.simSiPe.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion DO"
                pathUrl={dataSim.simDaOs.path}
                imgDir={dataSim.simDaOs.icon}
                title={dataSim.simDaOs.title}
                abstract={dataSim.simDaOs.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion DP"
                pathUrl={dataSim.simDoPe.path}
                imgDir={dataSim.simDoPe.icon}
                title={dataSim.simDoPe.title}
                abstract={dataSim.simDoPe.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion MA"
                pathUrl={dataSim.simMeAx.path}
                imgDir={dataSim.simMeAx.icon}
                title={dataSim.simMeAx.title}
                abstract={dataSim.simMeAx.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion MS"
                pathUrl={dataSim.simMaSp.path}
                imgDir={dataSim.simMaSp.icon}
                title={dataSim.simMaSp.title}
                abstract={dataSim.simMaSp.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion FC"
                pathUrl={dataSim.simFiCh.path}
                imgDir={dataSim.simFiCh.icon}
                title={dataSim.simFiCh.title}
                abstract={dataSim.simFiCh.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion BD"
                pathUrl={dataSim.simBoDr.path}
                imgDir={dataSim.simBoDr.icon}
                title={dataSim.simBoDr.title}
                abstract={dataSim.simBoDr.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion DO_20231"
                pathUrl={dataSim.simDoOs20231.path}
                imgDir={dataSim.simDoOs20231.icon}
                title={dataSim.simDoOs20231.title}
                abstract={dataSim.simDoOs20231.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion FM_20231"
                pathUrl={dataSim.simFlMo20231.path}
                imgDir={dataSim.simFlMo20231.icon}
                title={dataSim.simFlMo20231.title}
                abstract={dataSim.simFlMo20231.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion PL_20231"
                pathUrl={dataSim.simPaLa20231.path}
                imgDir={dataSim.simPaLa20231.icon}
                title={dataSim.simPaLa20231.title}
                abstract={dataSim.simPaLa20231.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion PO_20232"
                pathUrl={dataSim.simPiOs20232.path}
                imgDir={dataSim.simPiOs20232.icon}
                title={dataSim.simPiOs20232.title}
                abstract={dataSim.simPiOs20232.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion IM_20231"
                pathUrl={dataSim.simIsMa20231.path}
                imgDir={dataSim.simIsMa20231.icon}
                title={dataSim.simIsMa20231.title}
                abstract={dataSim.simIsMa20231.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion PC_2024_1"
                pathUrl={dataSim.simChPa20241.path}
                imgDir={dataSim.simChPa20241.icon}
                title={dataSim.simChPa20241.title}
                abstract={dataSim.simChPa20241.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion DS_20241"
                pathUrl={dataSim.simDoSl20241.path}
                imgDir={dataSim.simDoSl20241.icon}
                title={dataSim.simDoSl20241.title}
                abstract={dataSim.simDoSl20241.abst}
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
                buttonLabel="Simulacion TE_20241"
                pathUrl={dataSim.simTuEf20241.path}
                imgDir={dataSim.simTuEf20241.icon}
                title={dataSim.simTuEf20241.title}
                abstract={dataSim.simTuEf20241.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion PM_20241"
                pathUrl={dataSim.simPeMa20241.path}
                imgDir={dataSim.simPeMa20241.icon}
                title={dataSim.simPeMa20241.title}
                abstract={dataSim.simPeMa20241.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion MI"
                pathUrl={dataSim.simMaIn20241.path}
                imgDir={dataSim.simMaIn20241.icon}
                title={dataSim.simMaIn20241.title}
                abstract={dataSim.simMaIn20241.abst}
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
                buttonLabel="Simulacion AS_20241"
                pathUrl={dataSim.simAtSp20241.path}
                imgDir={dataSim.simAtSp20241.icon}
                title={dataSim.simAtSp20241.title}
                abstract={dataSim.simAtSp20241.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion PR_2025_1"
                pathUrl={dataSim.simPoRa20251.path}
                imgDir={dataSim.simPoRa20251.icon}
                title={dataSim.simPoRa20251.title}
                abstract={dataSim.simPoRa20251.abst}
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
                buttonLabel="Simulacion SG2_20252"
                pathUrl={dataSim.simStG220252.path}
                imgDir={dataSim.simStG220252.icon}
                title={dataSim.simStG220252.title}
                abstract={dataSim.simStG220252.abst}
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
                buttonLabel="Simulacion SC_20252"
                pathUrl={dataSim.simCoSy20252.path}
                imgDir={dataSim.simCoSy20252.icon}
                title={dataSim.simCoSy20252.title}
                abstract={dataSim.simCoSy20252.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion NO_20252"
                pathUrl={dataSim.simNoOs20252.path}
                imgDir={dataSim.simNoOs20252.icon}
                title={dataSim.simNoOs20252.title}
                abstract={dataSim.simNoOs20252.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion SE_20251"
                pathUrl={dataSim.simSiEa20251.path}
                imgDir={dataSim.simSiEa20251.icon}
                title={dataSim.simSiEa20251.title}
                abstract={dataSim.simSiEa20251.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion TC_20252"
                pathUrl={dataSim.simThCo20252.path}
                imgDir={dataSim.simThCo20252.icon}
                title={dataSim.simThCo20252.title}
                abstract={dataSim.simThCo20252.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion OG_20251"
                pathUrl={dataSim.simOpGe20251.path}
                imgDir={dataSim.simOpGe20251.icon}
                title={dataSim.simOpGe20251.title}
                abstract={dataSim.simOpGe20251.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion SF_20251"
                pathUrl={dataSim.simSoFo20251.path}
                imgDir={dataSim.simSoFo20251.icon}
                title={dataSim.simSoFo20251.title}
                abstract={dataSim.simSoFo20251.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion PS_20251"
                pathUrl={dataSim.simPeSo20251.path}
                imgDir={dataSim.simPeSo20251.icon}
                title={dataSim.simPeSo20251.title}
                abstract={dataSim.simPeSo20251.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion CM_20252"
                pathUrl={dataSim.simCoMa20252.path}
                imgDir={dataSim.simCoMa20252.icon}
                title={dataSim.simCoMa20252.title}
                abstract={dataSim.simCoMa20252.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion MW_20252"
                pathUrl={dataSim.simMaWh20252.path}
                imgDir={dataSim.simMaWh20252.icon}
                title={dataSim.simMaWh20252.title}
                abstract={dataSim.simMaWh20252.abst}
              />
            </div>
          </div>
        </div>

        <div className="SimFrame">
          <div className="Simulators-pane">
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion EC"
                pathUrl={dataSim.simEnCo.path}
                imgDir={dataSim.simEnCo.icon}
                title={dataSim.simEnCo.title}
                abstract={dataSim.simEnCo.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion CO"
                pathUrl={dataSim.simCoOs.path}
                imgDir={dataSim.simCoOs.icon}
                title={dataSim.simCoOs.title}
                abstract={dataSim.simCoOs.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion SR"
                pathUrl={dataSim.simSuRe.path}
                imgDir={dataSim.simSuRe.icon}
                title={dataSim.simSuRe.title}
                abstract={dataSim.simSuRe.abst}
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
                buttonLabel="Simulacion IM"
                pathUrl={dataSim.simIsMo.path}
                imgDir={dataSim.simIsMo.icon}
                title={dataSim.simIsMo.title}
                abstract={dataSim.simIsMo.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion RP_20231"
                pathUrl={dataSim.simRiPe20231.path}
                imgDir={dataSim.simRiPe20231.icon}
                title={dataSim.simRiPe20231.title}
                abstract={dataSim.simRiPe20231.abst}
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
                buttonLabel="Simulacion QA_20232"
                pathUrl={dataSim.simQuAr20232.path}
                imgDir={dataSim.simQuAr20232.icon}
                title={dataSim.simQuAr20232.title}
                abstract={dataSim.simQuAr20232.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion GD_20232"
                pathUrl={dataSim.simGaDi20232.path}
                imgDir={dataSim.simGaDi20232.icon}
                title={dataSim.simGaDi20232.title}
                abstract={dataSim.simGaDi20232.abst}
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
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion CC_20242"
                pathUrl={dataSim.simCiCa20242.path}
                imgDir={dataSim.simCiCa20242.icon}
                title={dataSim.simCiCa20242.title}
                abstract={dataSim.simCiCa20242.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion CO_20242"
                pathUrl={dataSim.simCoOs20242.path}
                imgDir={dataSim.simCoOs20242.icon}
                title={dataSim.simCoOs20242.title}
                abstract={dataSim.simCoOs20242.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion CM_20242"
                pathUrl={dataSim.simCyMo20242.path}
                imgDir={dataSim.simCyMo20242.icon}
                title={dataSim.simCyMo20242.title}
                abstract={dataSim.simCyMo20242.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion IM_20242"
                pathUrl={dataSim.simInMz20242.path}
                imgDir={dataSim.simInMz20242.icon}
                title={dataSim.simInMz20242.title}
                abstract={dataSim.simInMz20242.abst}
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
                buttonLabel="Simulacion TB_20242"
                pathUrl={dataSim.simThBo20242.path}
                imgDir={dataSim.simThBo20242.icon}
                title={dataSim.simThBo20242.title}
                abstract={dataSim.simThBo20242.abst}
              />
            </div>

            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion 1"
                pathUrl={dataSim.sim01.path}
                imgDir={dataSim.sim01.icon}
                title={dataSim.sim01.title}
                abstract={dataSim.sim01.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion 2"
                pathUrl={dataSim.sim02.path}
                imgDir={dataSim.sim02.icon}
                title={dataSim.sim02.title}
                abstract={dataSim.sim02.abst}
              />
            </div>
            <div className="SimButton">
              <SimDescriptor
                buttonLabel="Simulacion 3"
                pathUrl={dataSim.sim03.path}
                imgDir={dataSim.sim03.icon}
                title={dataSim.sim03.title}
                abstract={dataSim.sim03.abst}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
