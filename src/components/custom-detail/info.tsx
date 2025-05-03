import { Button, Card, Col, Descriptions, Image, Row } from "antd";
import LevelBadge from "components/badge/level";
import { PageCard } from "components/card";
import { UserRoleType } from "config";
import { AuthContext } from "context/auth";
import { EditScreenList } from "pages/dashboard/screening-list/components/table-actions/update";
import { useContext, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { Link } from "react-router-dom";
import file from "service/file";
import { ScreeningListType } from "service/screening_list/type";
import { ChevronLeft, Edit04 } from "untitledui-js-base";
import { parseMongolianID } from "utils/index";
interface InfoProps {
  data: ScreeningListType;
  refreshData?: () => void;
  isMyPlanedWork?: string;
}
const Info: React.FC<InfoProps> = ({ data, refreshData, isMyPlanedWork }) => {
  const intl = useIntl();
  const [updateinfo, setUpdateInfo] = useState<ScreeningListType>();
  const [user] = useContext(AuthContext);

  console.log(data);

  return (
    <PageCard className="w-full p-8 rounded-md" paddingRemove>
      <div className="flex items-center justify-between flex-wrap">
        <div className="flex items-center gap-6">
          <Link
            // to="/dashboard/screening-list"
            to={`${isMyPlanedWork
              ? "/dashboard/my-planned-work"
              : "/dashboard/screening-list"
              }`}
            style={{ textDecoration: "none" }}
          >
            <Button type="default" size="large" icon={<ChevronLeft />} />
          </Link>
          <div>
            <div className="text-[24px] font-semibold m-0 p-0">
              {data?.first_name || "-"}
            </div>
            <div className=" text-gray-500  text-[14px] m-0 p-0">
              <LevelBadge status={data?.assessment?.level} />
            </div>
          </div>
        </div>
        <div className="flex justify-center flex-col items-center lg:block pb-6">
          <div className="lg:flex-row lg:flex flex-col gap-2 justify-between p-4 lg:p-2">
            {(user?.user?.role === UserRoleType.case_manager ||
              user?.user?.role === UserRoleType.case_management_associate ||
              user?.user?.role === UserRoleType.senior_case_manager ||
              user?.user?.role === UserRoleType.doctor) &&
              !isMyPlanedWork && (
                <Button
                  type="primary"
                  icon={<Edit04 />}
                  className="flex items-center gap-3 mt-3 lg:ml-0 "
                  onClick={() => setUpdateInfo(data)}
                >
                  <FormattedMessage id="general_info_update" />
                </Button>
              )}
          </div>
        </div>
      </div>

      <Card className="flex flex-col gap-4 mt-6 bg-[#F5F8F8]">
        <Row gutter={20}>
          <Col lg={3} md={3} sm={3} xs={3}>
            {data?.profile?.physical_path && <Image width={150} height={'auto'} src={file.fileToUrl(data?.profile?.physical_path) || ""} alt="avatar" />}
          </Col>
          <Col lg={21} md={21} sm={21} xs={21}>
            <Descriptions column={4}>
              <Descriptions.Item label={intl.formatMessage({ id: "register" })}>{data?.rd} </Descriptions.Item>
              <Descriptions.Item label={intl.formatMessage({ id: "phone" })}>{`${data?.phone}`}</Descriptions.Item>
              <Descriptions.Item label={intl.formatMessage({ id: "gender" })}>{data?.gender === "male" ? intl.formatMessage({ id: "male" }) : intl.formatMessage({ id: "female" })}</Descriptions.Item>
              <Descriptions.Item label={intl.formatMessage({ id: "age" })}>{parseMongolianID(data?.rd)}</Descriptions.Item>
              <Descriptions.Item label={intl.formatMessage({ id: "caregiver" })}>{data?.caregiver?.who_is}</Descriptions.Item>
              <Descriptions.Item label={intl.formatMessage({ id: "caregiver_phone" })}>{data?.caregiver?.phone}</Descriptions.Item>
              <Descriptions.Item label={intl.formatMessage({ id: "cfs_score" })}>{`${data?.assessment?.cfs_point}`}</Descriptions.Item>
              <Descriptions.Item span={2} label={intl.formatMessage({ id: "resident_address" })}>{`${data?.address?.city?.name ?? ""
                }, ${data?.address?.district?.name ?? ""}, ${data?.address?.khoroo?.name ?? ""
                }, ${data?.address?.desc ?? ""}`}</Descriptions.Item>
            </Descriptions>
          </Col>
        </Row>

      </Card>
      {updateinfo && (
        <EditScreenList
          data={updateinfo}
          onCancel={() => setUpdateInfo(undefined)}
          onFinish={async () => {
            refreshData?.();
            setUpdateInfo(undefined);
          }}
        />
      )}
    </PageCard>
  );
};

export default Info;
