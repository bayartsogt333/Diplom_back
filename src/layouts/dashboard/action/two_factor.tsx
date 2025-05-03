import { ModalForm, ProFormText } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Col, notification, Row, Skeleton } from "antd";
import { AuthContext, useAuthContext } from "context/auth";
import { Action } from "context/type";
import { useContext } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import auth from "service/auth";
import twoFactor from "service/two-factor";

interface TwoFactorProps {
  visible: boolean;
  onClose: () => void;
  onFinish: () => void;
}

export const TwoFactor: React.FC<TwoFactorProps> = ({ visible, onClose, onFinish }) => {
  const [user] = useContext(AuthContext);
  const [_, setAuth] = useAuthContext();
  const { data, loading } = useRequest(twoFactor.generateTwoFactor, {
    ready: !user.user?.two_factor_enabled,
  });

  const confirmTwoFactor = useRequest(twoFactor.confirmTwoFactor, {
    manual: true,
    onSuccess: () => {
      notification.success({
        message: intl.formatMessage({ id: "success" }),
      });
      window.location.reload();
    },
    onError: (error: any) => {
      notification.error({
        message: error.message,
      });
    },
  });

  const disableTwoFactor = useRequest(twoFactor.disableTwoFactor, {
    manual: true,
    onSuccess: () => {
      notification.success({
        message: intl.formatMessage({ id: "success" }),
      });
      onFinish?.();
      window.location.reload();
    },
    onError: (error: any) => {
      notification.error({
        message: error.message,
      });
    },
  });

  const info = useRequest(auth.info, {
    manual: true,
    onSuccess: (data) => {
      setAuth([Action.SIGN_IN, data]);
      setAuth([Action.INIT, true]);
    },
    onError: () => {
      auth.removeToken();
      setAuth([Action.SIGN_OUT]);
      setAuth([Action.INIT, true]);
    },
  });

  const intl = useIntl();

  return (
    <ModalForm
      title={intl.formatMessage({
        id: user.user?.two_factor_enabled ? "2fa_code_disable" : "2fa_code_confirm",
      })}
      width={650}
      open={visible}
      onFinish={async (values) => {
        !user?.user?.two_factor_enabled ? await confirmTwoFactor.runAsync(values) : await disableTwoFactor.runAsync(values);
        onFinish?.();
      }}
      modalProps={{
        onCancel: onClose,
        styles: {
          header: {
            padding: "1.2rem",
            borderBottom: "1px solid #EAECF0",
          },
          content: {
            padding: "0",
          },
          body: {
            padding: "1.2rem 1.2rem 0 1.2rem",
          },
          footer: {
            padding: "0 1.2rem 1.2rem 1.2rem",
          },
        },
      }}
      submitter={{
        render: (props) => {
          return (
            <div className="flex items-center gap-4">
              <Button onClick={onClose} size="large" type="default">
                <FormattedMessage id="cancel" />
              </Button>
              <Button onClick={props.submit} size="large" type="primary">
                <FormattedMessage id="save" />
              </Button>
            </div>
          );
        },
      }}
    >
      {!user.user?.two_factor_enabled && (
        <Row gutter={[16, 16]} justify="center" align="middle">
          <Col span={24} flex={"auto"}>
            {loading ? (
              <Skeleton.Image active={loading} />
            ) : (
              <img width="300" src={`data:image/png;base64, ${data?.base64}`} alt="google authenticator" />
            )}
          </Col>
        </Row>
      )}

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <ProFormText.Password
            name="password"
            label={intl.formatMessage({ id: "password" })}
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: "required" }),
              },
            ]}
            fieldProps={{
              size: "large",
            }}
            placeholder={intl.formatMessage({ id: "password" })}
          />
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <ProFormText
            name="code"
            label={intl.formatMessage({ id: "2fa_code" })}
            rules={[
              {
                required: true,
                message: intl.formatMessage({ id: "required" }),
              },
            ]}
            fieldProps={{
              size: "large",
            }}
            placeholder={intl.formatMessage({ id: "2fa_code" })}
          />
        </Col>
      </Row>
    </ModalForm>
  );
};
