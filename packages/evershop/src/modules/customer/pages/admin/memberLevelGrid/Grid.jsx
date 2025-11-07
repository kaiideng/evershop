import { Card } from '@components/admin/Card';
import { Pagination } from '@components/admin/grid/Pagination';
import Area from '@components/common/Area';
import { Form } from '@components/common/form/Form.js';
import { InputField } from '@components/common/form/InputField.js';
import React, { useState } from 'react';
import { useQuery } from 'urql';

const MemberLevelsQuery = `
  query Query {
    memberLevels {
      items {
        memberLevelId
        uuid
        levelName
        levelOrder
        status
        description
        stats {
          memberCount
        }
        createdAt
      }
      total
    }
  }
`;

export default function Grid() {
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  
  const [result] = useQuery({
    query: MemberLevelsQuery
  });
  
  const { data, fetching, error } = result;
  
  if (error) {
    return <div>Error: {error.message}</div>;
  }
  
  return (
    <div>
      <Card
        title="Member Levels"
        actions={[
          {
            variant: 'interactive',
            name: 'Add Member Level',
            onAction: () => {
              // TODO: Implement add member level functionality
            }
          }
        ]}
      >
        <div className="mb-5">
          <div className="form-field">
            <input
              type="text"
              value={keyword}
              placeholder="Search member levels"
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
        </div>
        
        {fetching ? (
          <div>Loading...</div>
        ) : (
          <>
            {data.memberLevels.items.length === 0 ? (
              <div>No member levels to display.</div>
            ) : (
              <table className="listing sticky">
                <thead>
                  <tr>
                    <th className="align-bottom">
                      <div className="form-field mb-0">
                        <input
                          type="checkbox"
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedIds(data.memberLevels.items.map(l => l.uuid));
                            } else {
                              setSelectedIds([]);
                            }
                          }}
                        />
                      </div>
                    </th>
                    <th className="align-bottom">Level Name</th>
                    <th className="align-bottom">Order</th>
                    <th className="align-bottom">Status</th>
                    <th className="align-bottom">Member Count</th>
                    <th className="align-bottom">Description</th>
                    <th className="align-bottom">Created At</th>
                  </tr>
                </thead>
                <tbody>
                  {data.memberLevels.items.map(level => (
                    <tr key={level.uuid}>
                      <td>
                        <div className="form-field mb-0">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(level.uuid)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedIds([...selectedIds, level.uuid]);
                              } else {
                                setSelectedIds(selectedIds.filter(id => id !== level.uuid));
                              }
                            }}
                          />
                        </div>
                      </td>
                      <td>
                        <div>
                          <a className="hover:underline font-semibold" href={`/admin/member-levels/edit/${level.uuid}`}>
                            {level.levelName}
                          </a>
                        </div>
                      </td>
                      <td>{level.levelOrder}</td>
                      <td>{level.status ? 'Enabled' : 'Disabled'}</td>
                      <td>{level.stats.memberCount}</td>
                      <td>{level.description || '-'}</td>
                      <td>{new Date(level.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            
            <Pagination
              total={data.memberLevels.total}
              count={data.memberLevels.items.length}
              page={page}
              hasNext={false}
              setPage={setPage}
            />
          </>
        )}
      </Card>
    </div>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 10
};
