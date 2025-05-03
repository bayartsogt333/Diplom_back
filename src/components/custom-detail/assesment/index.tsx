import { PageLoading } from "@ant-design/pro-layout";
import { Card, Col, Row } from "antd";
import AssesmentSvg from "assets/img/assesment.svg";
import IBadge from "components/badge";
import {
  BloodPressureCard,
  FamilyPicCard,
  ProgressCard,
  StatCard,
} from "components/card";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import {
  AssessmentListType,
  ComprehensiveType,
} from "service/screening_list/type";
import { BartherIndexModal } from "./assesment-modal/barthel-index";
import { EcoMap } from "./assesment-modal/ecomap";
import { FamilyPicModal } from "./assesment-modal/family_pic";
import { GDSModal } from "./assesment-modal/gds";
import { MiniCogModal } from "./assesment-modal/mini-cog";
import CareFociPercent from "./care-foci-percent";

interface AssesmentProps {
  selectedLevel: AssessmentListType | null;
  data: ComprehensiveType;
}

const Assesment: React.FC<AssesmentProps> = ({ selectedLevel, data }) => {
  const intl = useIntl();
  const [openModal, setOpenModal] = React.useState<string>("");

  if (!selectedLevel) {
    return <PageLoading />;
  }

  return data ? (
    <Card
      title={
        <div className="text-xl font-semibold flex flex-row gap-1">
          <img src={AssesmentSvg} alt="assesment" />
          <FormattedMessage id="screening_assessment" />
          {data?.comp_ass?.is_temporary ? (
            <IBadge
              title={intl.formatMessage({ id: "Incomplete" })}
              color="yellow"
            />
          ) : (
            <IBadge
              title={intl.formatMessage({ id: "state_complete" })}
              color="green"
            />
          )}
        </div>
      }
      className="card-header-remove"
    >
      <Row gutter={[20, 20]} className="mb-4">
        <Col xl={6} md={24} xs={24}>
          <Card
            bordered
            className="w-full p-0 card-header-remove custom-ant-card-padding-remove"
          >
            <CareFociPercent data={data?.care_foci_percent} />
          </Card>

          <div className="flex flex-col gap-1 mt-5">
            <div className="text-base font-semibold">
              <FormattedMessage id="drug" />
            </div>
            <Row gutter={16} className="flex flex-col ">
              <ul className="pl-6">
                {data.comp_ass?.drug_treatment?.drugs?.length || 0 > 0 ? (
                  data.comp_ass?.drug_treatment?.drugs?.map((drug, index) => (
                    <li
                      className={`text-sm text-gray-600 font-medium ${index === 0 ? "" : "mt-1"
                        }`}
                    >
                      {drug.name} - {drug.daily_or_monthly === "daily" ? "Өдөрт" : "Сард"} - {drug.frequency || 1} удаа
                    </li>
                  ))
                ) : (
                  <div>
                    <IBadge
                      title={<FormattedMessage id="empty" />}
                      color="gray"
                    />
                  </div>
                )}
              </ul>
            </Row>
          </div>

          <div className="flex flex-col gap-1 mt-5">
            <div className="text-base font-semibold">
              <FormattedMessage id="advensend_care" />
            </div>
            <Row gutter={16} className="flex flex-col ">
              {data.comp_ass.advance_care_planning?.is_have_self_care_lost_someone ? <ul>
                <li>
                  {data.comp_ass.advance_care_planning.have_self_care_lost_someone}
                </li>
                <li>
                  {data.comp_ass.advance_care_planning.decisions_maker}
                </li>
              </ul> : null}
            </Row>
          </div>

          <div className="flex flex-col gap-1 mt-5">
            <div className="text-base font-semibold">
              <FormattedMessage id="notes" />
            </div>
            <Row gutter={16} className="flex flex-col ">
              <ul>
                <li>
                  {data.comp_ass.environment?.general_remarks}
                </li>
                <li>
                  {data.comp_ass.psychological_resources?.other_note}
                </li>
                <li>
                  {data.comp_ass.spiritual_needs?.spiritual_issues_health}
                </li>
              </ul>
            </Row>
          </div>
        </Col>
        <Col xl={18} md={24} xs={24} className="flex flex-col gap-4">
          <Row gutter={[12, 24]}>
            <Col xxl={6} lg={12} sm={12} xs={24}>
              <BloodPressureCard
                title="arter_pressure"
                value={data?.health || 0}
              />
            </Col>
            <Col xxl={6} lg={12} sm={12} xs={24}>
              <StatCard
                title="heart_rate"
                value={data?.health?.heart_rate || 0}
              />
            </Col>
            <Col xxl={6} lg={12} sm={12} xs={24}>
              <StatCard
                title="respiratory_rate"
                value={data?.health?.respiratory_rate || 0}
              />
            </Col>
            <Col xxl={6} lg={12} sm={12} xs={24}>
              <StatCard
                title="body_temp"
                value={data?.health?.body_temp || 0}
              />
            </Col>
          </Row>
          <Row gutter={[12, 24]}>
            <Col lg={8} md={24} sm={24} xs={24}>
              <ProgressCard
                title={intl.formatMessage({ id: "mini_cog" })}
                value={data?.mini_cog?.total_point || 0}
                number={1}
                onClick={() => setOpenModal("mini-cog")}
              />
            </Col>
            <Col lg={8} md={24} sm={24} xs={24}>
              <ProgressCard
                title={intl.formatMessage({ id: "barthel_index" })}
                value={data?.barthel_index?.point || 0}
                number={2}
                onClick={() => setOpenModal("barthel")}
              />
            </Col>
            <Col lg={8} md={24} sm={24} xs={24}>
              <ProgressCard
                title={intl.formatMessage({ id: "gds" })}
                value={data?.gds?.point || 0}
                number={3}
                onClick={() => setOpenModal("gds")}
              />
            </Col>
          </Row>
          <Row gutter={[16, 16]}>
            <Col lg={12} md={24} sm={24} xs={24}>
              <FamilyPicCard
                title={intl.formatMessage({ id: "family_pic" })}
                value={data?.gds?.point || 0}
                number={3}
                onClick={() => setOpenModal("family_pic")}
              />
            </Col>
            <Col lg={12} md={24} sm={24} xs={24}>
              <FamilyPicCard
                title={intl.formatMessage({ id: "elderly_social_conv" })}
                value={data?.gds?.point || 0}
                number={3}
                onClick={() => setOpenModal("eco_map")}
              />
            </Col>
          </Row>
        </Col>
      </Row>

      {openModal === "mini-cog" && (
        <MiniCogModal data={data?.mini_cog} onCancel={() => setOpenModal("")} />
      )}
      {openModal === "barthel" && (
        <BartherIndexModal
          data={data?.barthel_index?.items}
          onCancel={() => setOpenModal("")}
        />
      )}
      {openModal === "gds" && (
        <GDSModal data={data?.gds} onCancel={() => setOpenModal("")} />
      )}
      {openModal === "family_pic" && (
        <FamilyPicModal
          data={data?.comp_ass}
          onCancel={() => setOpenModal("")}
        />
      )}
      {openModal === "eco_map" && (
        <EcoMap data={data?.comp_ass} onCancel={() => setOpenModal("")} />
      )}
    </Card>
  ) : null;
};

export default Assesment;
