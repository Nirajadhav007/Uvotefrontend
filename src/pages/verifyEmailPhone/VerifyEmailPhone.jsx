import React from 'react';
import { Form, Input, Button, Alert, Space } from 'antd';
import { useNavigate } from 'react-router-dom';
import './verifyEmailPhone.scss'; // You might want to rename this SCSS file as well
import axios from 'axios';
import { API_BASE_URL } from '../../config';
// notification
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Renamed component for clarity
const VerifyEmail = () => {
  const navigate = useNavigate();

  // Notification functions
  const errorNotify = (errorMsg) => toast.error(errorMsg, { autoClose: 3000 });
  const successNotify = (successMsg) => toast.success(successMsg, { autoClose: 3000 });

  const onFinish = async (values) => {
    try {
      // The endpoint should point to your updated verify route (e.g., /verifyEmail)
      const response = await axios.post(`${API_BASE_URL}/verifyEmail`, {
        email: values.email,
        emailCode: values.emailCode,
        // phoneCode is no longer sent
      });

      if (response.status === 200) {
        successNotify(response.data.message);
        // Redirect to the login page
        setTimeout(() => {
          navigate('/');
        }, 3000); // 3 seconds delay
      }
    } catch (error) {
      if (error.response) {
        // Server responded with a status other than 200 range
        errorNotify('Error: ' + error.response.data.error);
      } else {
        // Request was made but no response received
        errorNotify('No response received from server.');
      }
    }
  };

  return (
    <div className="verify-container">
      <ToastContainer />
      <div className="verify-form-content">
        {/* Title updated */}
        <h2>Verify Your Email</h2>
        <Space
          direction="vertical"
          style={{
            width: '80%',
          }}
        >
          <Alert
            className='info-container'
            message="Informational Notes"
            // Description updated
            description="A verification code has been sent to your email."
            type="info"
            showIcon
          />
        </Space>
        <Form
          // Form name updated for clarity
          name="verify_email"
          className="verify-form"
          onFinish={onFinish}
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Please input your Email!' }]}
          >
            <Input className="large-input" placeholder="Email address" />
          </Form.Item>
          <Form.Item
            name="emailCode"
            rules={[{ required: true, message: 'Please input the Email Verification Code!' }]}
          >
            <Input className="large-input" placeholder="Email Verification Code" />
          </Form.Item>
          
          {/* The entire Form.Item for phoneCode has been removed */}

          <Form.Item>
            <Button type="primary" htmlType="submit" className="verify-form-button large-input">
              Verify
            </Button>
          </Form.Item>
          <div className="all-rights-reserved">
            © 2025 <span>YouVote</span> Inc. all rights reserved.
          </div>
        </Form>
      </div>
    </div>
  );
};

// Export name updated
export default VerifyEmail;