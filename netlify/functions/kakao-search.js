exports.handler = async (event) => {
  const key = process.env.KAKAO_REST_API_KEY;
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  };

  if (!key) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({
        error: 'Netlify 환경변수 KAKAO_REST_API_KEY가 설정되지 않았어요.'
      })
    };
  }

  const query = (
    event.queryStringParameters?.query || ''
  ).trim();

  if (query.length < 2) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        error: '검색어를 두 글자 이상 입력해 주세요.'
      })
    };
  }

  try {
    const url = new URL(
      'https://dapi.kakao.com/v2/local/search/keyword.json'
    );
    url.searchParams.set('query', query);
    url.searchParams.set('size', '10');

    const response = await fetch(url, {
      headers: {
        Authorization: `KakaoAK ${key}`
      }
    });

    const data = await response.json();

    return {
      statusCode: response.status,
      headers,
      body: JSON.stringify(
        response.ok
          ? data
          : {
              error: data.msg || '카카오 장소 검색 요청에 실패했어요.',
              code: data.code
            }
      )
    };
  } catch (error) {
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({
        error: '카카오 검색 서버에 연결하지 못했어요.'
      })
    };
  }
};
