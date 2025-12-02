"""
Email service for sending emails asynchronously
"""

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import List, Optional
import asyncio
from concurrent.futures import ThreadPoolExecutor

from app.core.config import settings


class EmailService:
    """
    Service for sending emails via SMTP
    """
    
    def __init__(self):
        self.host = settings.MAIL_HOST
        self.port = settings.MAIL_PORT
        self.username = settings.MAIL_USERNAME
        self.password = settings.MAIL_PASSWORD
        self.encryption = settings.MAIL_ENCRYPTION
        self.from_address = settings.MAIL_FROM_ADDRESS
        self.from_name = settings.MAIL_FROM_NAME
        self.executor = ThreadPoolExecutor(max_workers=3)
    
    def _send_email_sync(
        self,
        to_email: str,
        subject: str,
        html_content: str,
        text_content: Optional[str] = None
    ) -> bool:
        """
        Synchronous email sending (runs in thread pool)
        """
        try:
            message = MIMEMultipart("alternative")
            message["Subject"] = subject
            message["From"] = f"{self.from_name} <{self.from_address}>"
            message["To"] = to_email
            
            if text_content:
                text_part = MIMEText(text_content, "plain")
                message.attach(text_part)
            
            html_part = MIMEText(html_content, "html")
            message.attach(html_part)
            
            if self.encryption == "tls":
                server = smtplib.SMTP(self.host, self.port)
                server.starttls()
            elif self.encryption == "ssl":
                server = smtplib.SMTP_SSL(self.host, self.port)
            else:
                server = smtplib.SMTP(self.host, self.port)
            
            server.login(self.username, self.password)
            server.sendmail(self.from_address, to_email, message.as_string())
            server.quit()
            
            return True
        except Exception as e:
            print(f"❌ Failed to send email to {to_email}: {str(e)}")
            return False
    
    async def send_email(
        self,
        to_email: str,
        subject: str,
        html_content: str,
        text_content: Optional[str] = None
    ) -> bool:
        """
        Asynchronous email sending
        """
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(
            self.executor,
            self._send_email_sync,
            to_email,
            subject,
            html_content,
            text_content
        )
        return result
    
    async def send_verification_email(self, to_email: str, to_name: str, token: str) -> bool:
        """
        Send email verification link
        """
        # Use backend API endpoint directly for verification
        # Assuming backend is running on localhost:8000
        verification_url = f"http://localhost:8000/auth/verify-email?token={token}"
        
        subject = f"Verify Your Email - {settings.APP_NAME}"
        
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Verify Email</title>
            <style>
                body {{
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    margin: 0;
                    padding: 0;
                    background-color: #f4f4f4;
                }}
                .container {{
                    max-width: 600px;
                    margin: 40px auto;
                    background: #ffffff;
                    border-radius: 10px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    overflow: hidden;
                }}
                .header {{
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 30px 20px;
                    text-align: center;
                }}
                .header h1 {{
                    margin: 0;
                    font-size: 24px;
                    font-weight: 600;
                }}
                .content {{
                    padding: 40px 30px;
                    text-align: center;
                }}
                .welcome-text {{
                    font-size: 18px;
                    color: #2d3748;
                    margin-bottom: 20px;
                }}
                .message {{
                    color: #718096;
                    margin-bottom: 30px;
                }}
                .button {{
                    display: inline-block;
                    padding: 14px 32px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    text-decoration: none;
                    border-radius: 50px;
                    font-weight: 600;
                    font-size: 16px;
                    transition: transform 0.2s;
                    box-shadow: 0 4px 14px rgba(102, 126, 234, 0.4);
                }}
                .button:hover {{
                    transform: translateY(-2px);
                }}
                .link-text {{
                    margin-top: 30px;
                    font-size: 12px;
                    color: #a0aec0;
                }}
                .link-url {{
                    color: #667eea;
                    word-break: break-all;
                }}
                .footer {{
                    background-color: #f7fafc;
                    padding: 20px;
                    text-align: center;
                    font-size: 12px;
                    color: #a0aec0;
                    border-top: 1px solid #edf2f7;
                }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Welcome to {settings.APP_NAME}</h1>
                </div>
                <div class="content">
                    <p class="welcome-text">Hi {to_name},</p>
                    <p class="message">
                        Thanks for getting started with {settings.APP_NAME}! 
                        We're excited to have you on board. To complete your registration and access all features, please verify your email address.
                    </p>
                    <a href="{verification_url}" class="button">Verify Email Address</a>
                    
                    <div class="link-text">
                        <p>If the button doesn't work, copy and paste this link into your browser:</p>
                        <p class="link-url">{verification_url}</p>
                    </div>
                </div>
                <div class="footer">
                    <p>This link will expire in 24 hours.</p>
                    <p>If you didn't create an account with {settings.APP_NAME}, please ignore this email.</p>
                    <p>&copy; 2025 {settings.APP_NAME}. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_content = f"""
        Welcome to {settings.APP_NAME}!
        
        Hi {to_name},
        
        Thank you for registering. Please verify your email by clicking this link:
        {verification_url}
        
        This link will expire in 24 hours.
        
        If you didn't create an account, please ignore this email.
        
        © 2025 {settings.APP_NAME}
        """
        
        return await self.send_email(to_email, subject, html_content, text_content)
    
    async def send_password_reset_email(self, to_email: str, to_name: str, token: str) -> bool:
        """
        Send password reset link
        """
        reset_url = f"{settings.FRONTEND_URL}/reset-password?token={token}"
        
        subject = f"Reset Your Password - {settings.APP_NAME}"
        
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background-color: #FF5722; color: white; padding: 20px; text-align: center; }}
                .content {{ padding: 20px; background-color: #f9f9f9; }}
                .button {{ 
                    display: inline-block; 
                    padding: 12px 24px; 
                    background-color: #FF5722; 
                    color: white; 
                    text-decoration: none; 
                    border-radius: 4px;
                    margin: 20px 0;
                }}
                .footer {{ text-align: center; padding: 20px; font-size: 12px; color: #666; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Password Reset Request</h1>
                </div>
                <div class="content">
                    <h2>Hi {to_name},</h2>
                    <p>We received a request to reset your password. Click the button below to create a new password:</p>
                    <div style="text-align: center;">
                        <a href="{reset_url}" class="button">Reset Password</a>
                    </div>
                    <p>Or copy and paste this link into your browser:</p>
                    <p style="word-break: break-all; color: #FF5722;">{reset_url}</p>
                    <p><strong>This link will expire in 1 hour.</strong></p>
                    <p>If you didn't request a password reset, please ignore this email.</p>
                </div>
                <div class="footer">
                    <p>&copy; 2025 {settings.APP_NAME}. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_content = f"""
        Password Reset Request
        
        Hi {to_name},
        
        We received a request to reset your password. Click this link to reset:
        {reset_url}
        
        This link will expire in 1 hour.
        
        If you didn't request this, please ignore this email.
        
        © 2025 {settings.APP_NAME}
        """
        
        return await self.send_email(to_email, subject, html_content, text_content)


# Global email service instance
email_service = EmailService()
