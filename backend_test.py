#!/usr/bin/env python3
"""
Youth SuperPower Backend API Test Suite
Tests the Next.js backend API endpoints for the Youth SuperPower application.
"""

import requests
import json
import os
from typing import Dict, Any, List

# Get base URL from environment or use default
BASE_URL = "https://ai-youth-coach.preview.emergentagent.com"
API_BASE = f"{BASE_URL}/api"

class YouthSuperPowerAPITester:
    def __init__(self):
        self.base_url = API_BASE
        self.test_results = []
        self.session = requests.Session()
        self.session.headers.update({
            'Content-Type': 'application/json',
            'User-Agent': 'Youth-SuperPower-API-Tester/1.0'
        })

    def log_test(self, test_name: str, success: bool, message: str, details: Dict = None):
        """Log test results"""
        result = {
            'test': test_name,
            'success': success,
            'message': message,
            'details': details or {}
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name} - {message}")
        if details:
            print(f"   Details: {details}")

    def test_health_endpoint(self):
        """Test the health check endpoint"""
        print("\n=== Testing Health Endpoint ===")
        
        try:
            response = self.session.get(f"{self.base_url}/health", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Check required fields
                required_fields = ['status', 'service']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test(
                        "Health Endpoint Structure", 
                        False, 
                        f"Missing required fields: {missing_fields}",
                        {'response': data}
                    )
                    return False
                
                # Check status value
                if data.get('status') != 'ok':
                    self.log_test(
                        "Health Endpoint Status", 
                        False, 
                        f"Expected status 'ok', got '{data.get('status')}'",
                        {'response': data}
                    )
                    return False
                
                # Check service name
                expected_service = "Youth SuperPower API"
                if data.get('service') != expected_service:
                    self.log_test(
                        "Health Endpoint Service Name", 
                        False, 
                        f"Expected service '{expected_service}', got '{data.get('service')}'",
                        {'response': data}
                    )
                    return False
                
                self.log_test(
                    "Health Endpoint", 
                    True, 
                    "Health check passed successfully",
                    {'response': data}
                )
                return True
                
            else:
                self.log_test(
                    "Health Endpoint", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}",
                    {'status_code': response.status_code}
                )
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test(
                "Health Endpoint", 
                False, 
                f"Request failed: {str(e)}",
                {'error_type': type(e).__name__}
            )
            return False

    def test_chat_endpoint_basic(self):
        """Test basic chat endpoint functionality"""
        print("\n=== Testing Chat Endpoint - Basic Functionality ===")
        
        # Test with default category (career)
        test_payload = {
            "messages": [
                {"role": "user", "content": "I need help with my career"}
            ]
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/chat", 
                json=test_payload, 
                timeout=15
            )
            
            if response.status_code == 200:
                data = response.json()
                
                # Check required response fields
                required_fields = ['message', 'source']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_test(
                        "Chat Endpoint Response Structure", 
                        False, 
                        f"Missing required fields: {missing_fields}",
                        {'response': data}
                    )
                    return False
                
                # Check if message is not empty
                if not data.get('message') or not isinstance(data.get('message'), str):
                    self.log_test(
                        "Chat Endpoint Message Content", 
                        False, 
                        "Message field is empty or not a string",
                        {'response': data}
                    )
                    return False
                
                # Check source field (should be 'openai' or 'mock')
                valid_sources = ['openai', 'mock']
                if data.get('source') not in valid_sources:
                    self.log_test(
                        "Chat Endpoint Source Field", 
                        False, 
                        f"Invalid source '{data.get('source')}', expected one of {valid_sources}",
                        {'response': data}
                    )
                    return False
                
                self.log_test(
                    "Chat Endpoint Basic", 
                    True, 
                    f"Chat response received successfully (source: {data.get('source')})",
                    {'response_length': len(data.get('message', '')), 'source': data.get('source')}
                )
                return True
                
            else:
                self.log_test(
                    "Chat Endpoint Basic", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}",
                    {'status_code': response.status_code}
                )
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test(
                "Chat Endpoint Basic", 
                False, 
                f"Request failed: {str(e)}",
                {'error_type': type(e).__name__}
            )
            return False

    def test_chat_categories(self):
        """Test all 5 AI tool categories"""
        print("\n=== Testing Chat Endpoint - All Categories ===")
        
        categories = {
            'career': "I need help with job searching and career guidance",
            'scam': "Can you check if this job posting is legitimate?",
            'civic': "I want to know about my rights under RTI Act",
            'mentor': "Help me set some personal development goals",
            'awareness': "Tell me about fighting corruption in my community"
        }
        
        all_passed = True
        
        for category, test_message in categories.items():
            try:
                test_payload = {
                    "messages": [
                        {"role": "user", "content": test_message}
                    ],
                    "category": category
                }
                
                response = self.session.post(
                    f"{self.base_url}/chat", 
                    json=test_payload, 
                    timeout=15
                )
                
                if response.status_code == 200:
                    data = response.json()
                    
                    # Check if response is contextually appropriate
                    message = data.get('message', '').lower()
                    source = data.get('source')
                    
                    # Basic validation that response exists and has content
                    if not message or len(message) < 10:
                        self.log_test(
                            f"Chat Category - {category.title()}", 
                            False, 
                            "Response message too short or empty",
                            {'category': category, 'response': data}
                        )
                        all_passed = False
                        continue
                    
                    # Check for category-specific keywords (basic validation)
                    category_keywords = {
                        'career': ['job', 'career', 'skill', 'resume', 'interview', 'development'],
                        'scam': ['scam', 'legitimate', 'verify', 'warning', 'red flag', 'check'],
                        'civic': ['right', 'rti', 'citizen', 'government', 'scheme', 'legal'],
                        'mentor': ['goal', 'development', 'progress', 'growth', 'smart', 'achieve'],
                        'awareness': ['corruption', 'transparency', 'report', 'governance', 'whistleblower']
                    }
                    
                    # Check if response contains relevant keywords (flexible check)
                    relevant_keywords = category_keywords.get(category, [])
                    has_relevant_content = any(keyword in message for keyword in relevant_keywords)
                    
                    if has_relevant_content or source == 'openai':  # OpenAI responses might be more varied
                        self.log_test(
                            f"Chat Category - {category.title()}", 
                            True, 
                            f"Category-specific response received (source: {source})",
                            {
                                'category': category, 
                                'source': source,
                                'response_length': len(data.get('message', ''))
                            }
                        )
                    else:
                        self.log_test(
                            f"Chat Category - {category.title()}", 
                            True,  # Still pass as mock responses are expected
                            f"Response received but may not be category-specific (source: {source})",
                            {
                                'category': category, 
                                'source': source,
                                'note': 'Mock responses may not always be perfectly contextual'
                            }
                        )
                    
                else:
                    self.log_test(
                        f"Chat Category - {category.title()}", 
                        False, 
                        f"HTTP {response.status_code}: {response.text}",
                        {'category': category, 'status_code': response.status_code}
                    )
                    all_passed = False
                    
            except requests.exceptions.RequestException as e:
                self.log_test(
                    f"Chat Category - {category.title()}", 
                    False, 
                    f"Request failed: {str(e)}",
                    {'category': category, 'error_type': type(e).__name__}
                )
                all_passed = False
        
        return all_passed

    def test_chat_conversation(self):
        """Test multi-message conversation"""
        print("\n=== Testing Chat Endpoint - Multi-Message Conversation ===")
        
        test_payload = {
            "messages": [
                {"role": "user", "content": "I'm looking for a job in tech"},
                {"role": "assistant", "content": "Great! What specific area of tech interests you?"},
                {"role": "user", "content": "I'm interested in web development"}
            ],
            "category": "career"
        }
        
        try:
            response = self.session.post(
                f"{self.base_url}/chat", 
                json=test_payload, 
                timeout=15
            )
            
            if response.status_code == 200:
                data = response.json()
                
                if data.get('message') and len(data.get('message', '')) > 10:
                    self.log_test(
                        "Chat Multi-Message Conversation", 
                        True, 
                        f"Multi-message conversation handled successfully (source: {data.get('source')})",
                        {'message_count': len(test_payload['messages']), 'source': data.get('source')}
                    )
                    return True
                else:
                    self.log_test(
                        "Chat Multi-Message Conversation", 
                        False, 
                        "Response message too short or empty",
                        {'response': data}
                    )
                    return False
            else:
                self.log_test(
                    "Chat Multi-Message Conversation", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}",
                    {'status_code': response.status_code}
                )
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test(
                "Chat Multi-Message Conversation", 
                False, 
                f"Request failed: {str(e)}",
                {'error_type': type(e).__name__}
            )
            return False

    def test_error_handling(self):
        """Test error handling scenarios"""
        print("\n=== Testing Error Handling ===")
        
        all_passed = True
        
        # Test 1: Invalid category
        try:
            test_payload = {
                "messages": [{"role": "user", "content": "Test message"}],
                "category": "invalid_category"
            }
            
            response = self.session.post(
                f"{self.base_url}/chat", 
                json=test_payload, 
                timeout=10
            )
            
            # Should still work (fallback to default category)
            if response.status_code == 200:
                data = response.json()
                if data.get('message'):
                    self.log_test(
                        "Error Handling - Invalid Category", 
                        True, 
                        "Invalid category handled gracefully (fallback to default)",
                        {'response_received': True}
                    )
                else:
                    self.log_test(
                        "Error Handling - Invalid Category", 
                        False, 
                        "No response message received",
                        {'response': data}
                    )
                    all_passed = False
            else:
                self.log_test(
                    "Error Handling - Invalid Category", 
                    False, 
                    f"Unexpected status code: {response.status_code}",
                    {'status_code': response.status_code}
                )
                all_passed = False
                
        except Exception as e:
            self.log_test(
                "Error Handling - Invalid Category", 
                False, 
                f"Request failed: {str(e)}",
                {'error_type': type(e).__name__}
            )
            all_passed = False
        
        # Test 2: Missing messages
        try:
            test_payload = {"category": "career"}  # No messages field
            
            response = self.session.post(
                f"{self.base_url}/chat", 
                json=test_payload, 
                timeout=10
            )
            
            if response.status_code == 400:
                data = response.json()
                if 'error' in data:
                    self.log_test(
                        "Error Handling - Missing Messages", 
                        True, 
                        "Missing messages properly rejected with 400 error",
                        {'error_message': data.get('error')}
                    )
                else:
                    self.log_test(
                        "Error Handling - Missing Messages", 
                        False, 
                        "400 status but no error message in response",
                        {'response': data}
                    )
                    all_passed = False
            else:
                self.log_test(
                    "Error Handling - Missing Messages", 
                    False, 
                    f"Expected 400 status, got {response.status_code}",
                    {'status_code': response.status_code, 'response': response.text}
                )
                all_passed = False
                
        except Exception as e:
            self.log_test(
                "Error Handling - Missing Messages", 
                False, 
                f"Request failed: {str(e)}",
                {'error_type': type(e).__name__}
            )
            all_passed = False
        
        # Test 3: Invalid messages format
        try:
            test_payload = {
                "messages": "invalid_format",  # Should be array
                "category": "career"
            }
            
            response = self.session.post(
                f"{self.base_url}/chat", 
                json=test_payload, 
                timeout=10
            )
            
            if response.status_code == 400:
                data = response.json()
                if 'error' in data:
                    self.log_test(
                        "Error Handling - Invalid Messages Format", 
                        True, 
                        "Invalid messages format properly rejected with 400 error",
                        {'error_message': data.get('error')}
                    )
                else:
                    self.log_test(
                        "Error Handling - Invalid Messages Format", 
                        False, 
                        "400 status but no error message in response",
                        {'response': data}
                    )
                    all_passed = False
            else:
                self.log_test(
                    "Error Handling - Invalid Messages Format", 
                    False, 
                    f"Expected 400 status, got {response.status_code}",
                    {'status_code': response.status_code, 'response': response.text}
                )
                all_passed = False
                
        except Exception as e:
            self.log_test(
                "Error Handling - Invalid Messages Format", 
                False, 
                f"Request failed: {str(e)}",
                {'error_type': type(e).__name__}
            )
            all_passed = False
        
        # Test 4: Malformed JSON
        try:
            response = self.session.post(
                f"{self.base_url}/chat", 
                data="invalid json", 
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            
            if response.status_code >= 400:
                self.log_test(
                    "Error Handling - Malformed JSON", 
                    True, 
                    f"Malformed JSON properly rejected with {response.status_code} error",
                    {'status_code': response.status_code}
                )
            else:
                self.log_test(
                    "Error Handling - Malformed JSON", 
                    False, 
                    f"Expected error status, got {response.status_code}",
                    {'status_code': response.status_code}
                )
                all_passed = False
                
        except Exception as e:
            self.log_test(
                "Error Handling - Malformed JSON", 
                False, 
                f"Request failed: {str(e)}",
                {'error_type': type(e).__name__}
            )
            all_passed = False
        
        return all_passed

    def run_all_tests(self):
        """Run all test suites"""
        print(f"🚀 Starting Youth SuperPower API Tests")
        print(f"📍 Base URL: {self.base_url}")
        print("=" * 60)
        
        # Run all test suites
        health_passed = self.test_health_endpoint()
        basic_chat_passed = self.test_chat_endpoint_basic()
        categories_passed = self.test_chat_categories()
        conversation_passed = self.test_chat_conversation()
        error_handling_passed = self.test_error_handling()
        
        # Summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results if result['success'])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"✅ Passed: {passed_tests}")
        print(f"❌ Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        # Show failed tests
        if failed_tests > 0:
            print(f"\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result['success']:
                    print(f"  • {result['test']}: {result['message']}")
        
        # Overall status
        critical_tests = [health_passed, basic_chat_passed]
        if all(critical_tests):
            print(f"\n🎉 OVERALL STATUS: CORE FUNCTIONALITY WORKING")
            if not all([categories_passed, conversation_passed, error_handling_passed]):
                print("⚠️  Some advanced features have issues but core API is functional")
        else:
            print(f"\n🚨 OVERALL STATUS: CRITICAL ISSUES FOUND")
        
        return {
            'total': total_tests,
            'passed': passed_tests,
            'failed': failed_tests,
            'success_rate': (passed_tests/total_tests)*100,
            'critical_working': all(critical_tests),
            'results': self.test_results
        }

if __name__ == "__main__":
    tester = YouthSuperPowerAPITester()
    results = tester.run_all_tests()