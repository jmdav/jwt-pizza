import { sleep, check, group, fail } from 'k6';
import http from 'k6/http'
import jsonpath from 'https://jslib.k6.io/jsonpath/1.0.2/index.js'

export const options = {
    cloud: {
        distribution: { 'amazon:us:ashburn': { loadZone: 'amazon:us:ashburn', percent: 100 } },
        apm: [],
    },
    thresholds: {},
    scenarios: {
        Scenario_1: {
            executor: 'ramping-vus',
            gracefulStop: '30s',
            stages: [
                { target: 5, duration: '30s' },
                { target: 15, duration: '1m' },
                { target: 10, duration: '30s' },
                { target: 0, duration: '30s' },
            ],
            gracefulRampDown: '30s',
            exec: 'scenario_1',
        },
    },
}

export function scenario_1() {
    let response

    const vars = {}

    group('page_2 - https://pizza.pizzajames.bond/', function () {
        // Homepage
        response = http.get('https://pizza.pizzajames.bond/', {
            headers: {
                accept:
                    'text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
                'accept-encoding': 'gzip, deflate, br, zstd',
                'accept-language': 'en',
                'cache-control': 'no-cache',
                priority: 'u=0, i',
                'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
                'sec-ch-ua-mobile': '?0',
                'sec-ch-ua-platform': '"Linux"',
                'sec-fetch-dest': 'document',
                'sec-fetch-mode': 'navigate',
                'sec-fetch-site': 'same-origin',
                'sec-fetch-user': '?1',
                'upgrade-insecure-requests': '1',
            },
        })

        // Login as admin
        response = http.put(
            'https://pizza-service.pizzajames.bond/api/auth',
            '{"email":"a@jwt.com","password":"admin"}',
            {
                headers: {
                    accept: '*/*',
                    'accept-encoding': 'gzip, deflate, br, zstd',
                    'accept-language': 'en',
                    'cache-control': 'no-cache',
                    'content-type': 'application/json',
                    origin: 'https://pizza.pizzajames.bond',
                    priority: 'u=1, i',
                    'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
                    'sec-ch-ua-mobile': '?0',
                    'sec-ch-ua-platform': '"Linux"',
                    'sec-fetch-dest': 'empty',
                    'sec-fetch-mode': 'cors',
                    'sec-fetch-site': 'same-site',
                },
            }
        )
        if (!check(response, { 'status equals 200': (response) => response.status.toString() === '200' })) {
            console.log(response.body);
            fail('Login was *not* 200');
        }


        vars['token1'] = jsonpath.query(response.json(), '$.token')[0]

        response = http.options('https://pizza-service.pizzajames.bond/api/auth', null, {
            headers: {
                accept: '*/*',
                'accept-encoding': 'gzip, deflate, br, zstd',
                'accept-language': 'en',
                'access-control-request-headers': 'content-type',
                'access-control-request-method': 'PUT',
                'cache-control': 'no-cache',
                origin: 'https://pizza.pizzajames.bond',
                priority: 'u=1, i',
                'sec-fetch-dest': 'empty',
                'sec-fetch-mode': 'cors',
                'sec-fetch-site': 'same-site',
            },
        })

        // Get menu
        response = http.get('https://pizza-service.pizzajames.bond/api/order/menu', {
            headers: {
                accept: '*/*',
                'accept-encoding': 'gzip, deflate, br, zstd',
                'accept-language': 'en',
                authorization: `Bearer ${vars['token1']}`,
                'cache-control': 'no-cache',
                'content-type': 'application/json',
                origin: 'https://pizza.pizzajames.bond',
                priority: 'u=1, i',
                'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
                'sec-ch-ua-mobile': '?0',
                'sec-ch-ua-platform': '"Linux"',
                'sec-fetch-dest': 'empty',
                'sec-fetch-mode': 'cors',
                'sec-fetch-site': 'same-site',
            },
        })

        vars['title1'] = jsonpath.query(response.json(), '$[4].title')[0]

        response = http.options('https://pizza-service.pizzajames.bond/api/order/menu', null, {
            headers: {
                accept: '*/*',
                'accept-encoding': 'gzip, deflate, br, zstd',
                'accept-language': 'en',
                'access-control-request-headers': 'authorization,content-type',
                'access-control-request-method': 'GET',
                'cache-control': 'no-cache',
                origin: 'https://pizza.pizzajames.bond',
                priority: 'u=1, i',
                'sec-fetch-dest': 'empty',
                'sec-fetch-mode': 'cors',
                'sec-fetch-site': 'same-site',
            },
        })

        // Get Menu Items
        response = http.get(
            'https://pizza-service.pizzajames.bond/api/franchise?page=0&limit=20&name=*',
            {
                headers: {
                    accept: '*/*',
                    'accept-encoding': 'gzip, deflate, br, zstd',
                    'accept-language': 'en',
                    authorization: `Bearer ${vars['token1']}`,
                    'cache-control': 'no-cache',
                    'content-type': 'application/json',
                    origin: 'https://pizza.pizzajames.bond',
                    priority: 'u=1, i',
                    'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
                    'sec-ch-ua-mobile': '?0',
                    'sec-ch-ua-platform': '"Linux"',
                    'sec-fetch-dest': 'empty',
                    'sec-fetch-mode': 'cors',
                    'sec-fetch-site': 'same-site',
                },
            }
        )

        response = http.options(
            'https://pizza-service.pizzajames.bond/api/franchise?page=0&limit=20&name=*',
            null,
            {
                headers: {
                    accept: '*/*',
                    'accept-encoding': 'gzip, deflate, br, zstd',
                    'accept-language': 'en',
                    'access-control-request-headers': 'authorization,content-type',
                    'access-control-request-method': 'GET',
                    'cache-control': 'no-cache',
                    origin: 'https://pizza.pizzajames.bond',
                    priority: 'u=1, i',
                    'sec-fetch-dest': 'empty',
                    'sec-fetch-mode': 'cors',
                    'sec-fetch-site': 'same-site',
                },
            }
        )

        response = http.get('https://pizza-service.pizzajames.bond/api/user/me', {
            headers: {
                accept: '*/*',
                'accept-encoding': 'gzip, deflate, br, zstd',
                'accept-language': 'en',
                authorization: `Bearer ${vars['token1']}`,
                'cache-control': 'no-cache',
                'content-type': 'application/json',
                origin: 'https://pizza.pizzajames.bond',
                priority: 'u=1, i',
                'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
                'sec-ch-ua-mobile': '?0',
                'sec-ch-ua-platform': '"Linux"',
                'sec-fetch-dest': 'empty',
                'sec-fetch-mode': 'cors',
                'sec-fetch-site': 'same-site',
            },
        })

        response = http.options('https://pizza-service.pizzajames.bond/api/user/me', null, {
            headers: {
                accept: '*/*',
                'accept-encoding': 'gzip, deflate, br, zstd',
                'accept-language': 'en',
                'access-control-request-headers': 'authorization,content-type',
                'access-control-request-method': 'GET',
                'cache-control': 'no-cache',
                origin: 'https://pizza.pizzajames.bond',
                priority: 'u=1, i',
                'sec-fetch-dest': 'empty',
                'sec-fetch-mode': 'cors',
                'sec-fetch-site': 'same-site',
            },
        })

        // Order pizza
        response = http.post(
            'https://pizza-service.pizzajames.bond/api/order',
            `{"items":[{"menuId":5,"description":"${vars['title1']}","price":0.0099}],"storeId":"1","franchiseId":1}`,
            {
                headers: {
                    accept: '*/*',
                    'accept-encoding': 'gzip, deflate, br, zstd',
                    'accept-language': 'en',
                    authorization: `Bearer ${vars['token1']}`,
                    'cache-control': 'no-cache',
                    'content-type': 'application/json',
                    origin: 'https://pizza.pizzajames.bond',
                    priority: 'u=1, i',
                    'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
                    'sec-ch-ua-mobile': '?0',
                    'sec-ch-ua-platform': '"Linux"',
                    'sec-fetch-dest': 'empty',
                    'sec-fetch-mode': 'cors',
                    'sec-fetch-site': 'same-site',
                },
            }
        )

        response = http.options('https://pizza-service.pizzajames.bond/api/order', null, {
            headers: {
                accept: '*/*',
                'accept-encoding': 'gzip, deflate, br, zstd',
                'accept-language': 'en',
                'access-control-request-headers': 'authorization,content-type',
                'access-control-request-method': 'POST',
                'cache-control': 'no-cache',
                origin: 'https://pizza.pizzajames.bond',
                priority: 'u=1, i',
                'sec-fetch-dest': 'empty',
                'sec-fetch-mode': 'cors',
                'sec-fetch-site': 'same-site',
            },
        })

        // Verify Pizza
        response = http.post(
            'https://pizza-factory.cs329.click/api/order/verify',
            '{"jwt":"eyJpYXQiOjE3OTU0ODkwMjksImV4cCI6MTc5NTU3NTQyOSwiaXNzIjoiY3MzMjkuY2xpY2siLCJhbGciOiJSUzI1NiIsImtpZCI6Ik9TcF94VzhlM3kwNk1KS3ZIeW9sRFZMaXZXX2hnTWxhcFZSUVFQVndiY0UifQ.eyJ2ZW5kb3IiOnsiaWQiOiJqbWQyNzYiLCJuYW1lIjoiSmFtZXMgRGF2aWVzIn0sImRpbmVyIjp7ImlkIjoxLCJuYW1lIjoi5bi455So5ZCN5a2XIiwiZW1haWwiOiJhQGp3dC5jb20ifSwib3JkZXIiOnsiaXRlbXMiOlt7Im1lbnVJZCI6NSwiZGVzY3JpcHRpb24iOiJDaGFycmVkIExlb3BhcmQiLCJwcmljZSI6MC4wMDk5fV0sInN0b3JlSWQiOiIxIiwiZnJhbmNoaXNlSWQiOjEsImlkIjo1Nn19.Sd-k-W8I2WMCBPKUnjWqJDnw1cgJ32XhKoJ7knLXIu1HEv01hWqLeW8kKfi10puCHj7UCJ3xdHf1CZhvir4ps8mJDQWuUXhZpp5kDe4O6A_W1Z9qDwG4W52WykrlRptfvlk2GPprIQSQsmmSuox4JeX5SQ4h4qVs4JWpAbGWPr9WI6vnmnjRpnx4HOIXqxWzvhXnu8EdUhdxzbsU1U5ojhK5_oVLaB8xjA_LsdeyhqA5uWs3dK5hhr7F-NgcMstSfqXyiW2aM1je4tznooyBXuAS2ATL9QCRbNst2ns7v4YsC5rEqBdUXFtad1ze_aqsMwprZdmkPb2XEb_DVf2dvoz4PaUGdsyNsO7sAVa9HlB-0hXArPYv7_L-QgbtYmnEvEbkm0DkooQpbDbfcwOrGff481eB1WU-bUdxqYyJgfCuA7cjnRV98rlCMZH40xH1IovDFR4xdWGi9EfID-yyD5Q2I5rRF0FkpD7FUu9P3jmgqfFh2UyGFftHC-TYA_735OJ9JvgDVKCLh8wQWORn46dJ86P2cvu27sQrnPq_himEJyJL2CME9QlshakxAvWN27uwYaOGH43ipXQoKYrMhTri79xCiiiBVPgPM8fAXoY04R_4DR2U3VI18qi-lrAe34cyHEjdoOKjz0DYtbUdIcae9qUxtuGCKd6DNIYNKz0"}',
            {
                headers: {
                    accept: '*/*',
                    'accept-encoding': 'gzip, deflate, br, zstd',
                    'accept-language': 'en',
                    authorization: `Bearer ${vars['token1']}`,
                    'cache-control': 'no-cache',
                    'content-type': 'application/json',
                    origin: 'https://pizza.pizzajames.bond',
                    priority: 'u=1, i',
                    'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
                    'sec-ch-ua-mobile': '?0',
                    'sec-ch-ua-platform': '"Linux"',
                    'sec-fetch-dest': 'empty',
                    'sec-fetch-mode': 'cors',
                    'sec-fetch-site': 'cross-site',
                    'sec-fetch-storage-access': 'active',
                },
            }
        )

        response = http.options('https://pizza-factory.cs329.click/api/order/verify', null, {
            headers: {
                accept: '*/*',
                'accept-encoding': 'gzip, deflate, br, zstd',
                'accept-language': 'en',
                'access-control-request-headers': 'authorization,content-type',
                'access-control-request-method': 'POST',
                'cache-control': 'no-cache',
                origin: 'https://pizza.pizzajames.bond',
                priority: 'u=1, i',
                'sec-fetch-dest': 'empty',
                'sec-fetch-mode': 'cors',
                'sec-fetch-site': 'cross-site',
            },
        })
    })

    // Automatically added sleep
    sleep(1)
}
