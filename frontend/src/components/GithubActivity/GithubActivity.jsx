import { Col, Card } from "antd";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserRepos, clearError } from "../../feature/gitHubActivity/gitHubActivitySlice";

function GithubActivity() {
  const dispatch = useDispatch();
  const { repos, loading, error } = useSelector((state) => state.github);
  console.log('repos', repos);
  const [username, setUsername] = useState('mustafasenay');

  useEffect(() => {
    dispatch(fetchUserRepos(username.trim()));
  }, [dispatch]);


  if (loading) {
    return (
      <Col span={24}>
        <Card style={{ height: '30rem',backgroundColor: '#0D1B2A', border: '1px solid #0D1B2A', overflowY: 'scroll' }}>
          <h3 style={{ margin: '0px', padding: '0px', textAlign: 'center', color: '#E0E1DD' }}>Loading ...</h3>
        </Card>
      </Col >
    )
  }

  return (
    <Col span={24}>
      <Card style={{ height: '30rem', backgroundColor: '#0D1B2A', border: '1px solid #0D1B2A', overflowY: 'scroll' }} className="github-card">
        <h3 style={{ margin: '0px', padding: '0px', textAlign: 'center', color: '#E0E1DD' }}>GitHub Aktivite</h3>
        {repos?.length > 0 ? (
          <div style={{ overflowWrap: 'break-word' }}>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {repos?.map((repo) => (
                <li key={repo.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #415A77', borderRadius: '1rem', backgroundColor: '#415A77' }}>
                  <strong style={{ color: '#E0E1DD' }} >{repo.name}<a href={repos.svn_url} style={{ color: '#E0E1DD' }}> → link</a></strong>
                  <p style={{ color: '#E0E1DD' }}>{repo.description || 'Açıklama yok'}</p>
                  <small style={{ color: '#E0E1DD' }}>
                    ⭐ {repo.stargazers_count} |
                    🍴 {repo.forks_count} |
                    📅 {new Date(repo.updated_at).toLocaleDateString('tr-TR')}
                  </small>
                </li>
              ))}
            </ul>
          </div>
        ) : !loading && !error && (
          <p>Henüz repo yüklenmedi.</p>
        )}

        {error && (
          <div style={{ color: 'red', marginBottom: '10px' }}>
            Hata: {error}
            <button onClick={() => dispatch(clearError())} style={{ marginLeft: '10px' }}>
              X
            </button>
          </div>
        )}
      </Card>
    </Col >
  )
}

export default GithubActivity;
