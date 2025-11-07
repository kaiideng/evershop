import { Card } from '@components/admin/Card';
import { Pagination } from '@components/admin/grid/Pagination';
import Area from '@components/common/Area';
import { Form } from '@components/common/form/Form.js';
import { InputField } from '@components/common/form/InputField.js';
import React, { useState } from 'react';
import { useQuery } from 'urql';

const BundlesQuery = `
  query Query {
    bundles {
      items {
        bundleId
        uuid
        name
        sku
        price {
          regular {
            text
          }
        }
        status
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
    query: BundlesQuery
  });
  
  const { data, fetching, error } = result;
  
  if (error) {
    return <div>Error: {error.message}</div>;
  }
  
  return (
    <div>
      <Card
        title="Bundles"
        actions={[
          {
            variant: 'interactive',
            name: 'Add Bundle',
            onAction: () => {
              // TODO: Implement add bundle functionality
            }
          }
        ]}
      >
        <div className="mb-5">
          <div className="form-field">
            <input
              type="text"
              value={keyword}
              placeholder="Search bundles"
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
        </div>
        
        {fetching ? (
          <div>Loading...</div>
        ) : (
          <>
            {data.bundles.items.length === 0 ? (
              <div>No bundles to display.</div>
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
                              setSelectedIds(data.bundles.items.map(b => b.uuid));
                            } else {
                              setSelectedIds([]);
                            }
                          }}
                        />
                      </div>
                    </th>
                    <th className="align-bottom">Name</th>
                    <th className="align-bottom">SKU</th>
                    <th className="align-bottom">Price</th>
                    <th className="align-bottom">Status</th>
                    <th className="align-bottom">Created At</th>
                  </tr>
                </thead>
                <tbody>
                  {data.bundles.items.map(bundle => (
                    <tr key={bundle.uuid}>
                      <td>
                        <div className="form-field mb-0">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(bundle.uuid)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedIds([...selectedIds, bundle.uuid]);
                              } else {
                                setSelectedIds(selectedIds.filter(id => id !== bundle.uuid));
                              }
                            }}
                          />
                        </div>
                      </td>
                      <td>
                        <div>
                          <a className="hover:underline font-semibold" href={`/admin/bundles/edit/${bundle.uuid}`}>
                            {bundle.name}
                          </a>
                        </div>
                      </td>
                      <td>{bundle.sku}</td>
                      <td>{bundle.price.regular.text}</td>
                      <td>{bundle.status ? 'Enabled' : 'Disabled'}</td>
                      <td>{new Date(bundle.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            
            <Pagination
              total={data.bundles.total}
              count={data.bundles.items.length}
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
