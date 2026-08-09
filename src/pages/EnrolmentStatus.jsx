import { Form, Card, Container } from 'react-bootstrap';
import { useState } from 'react';

export default function EnrolmentStatus() {
  const [grade, setGrade] = useState('');

  // Grade data mapping
  const gradeData = {
    'Grade 1': { fee: '$1,000', status: 'Enrollment Open ✅', isOpen: true },
    'Grade 2': { fee: '$1,200', status: 'Enrollment Closed ❌', isOpen: false },
    'Grade 3': { fee: '$1,500', status: 'Enrollment Open ✅', isOpen: true },
  };

  const handleChange = (event) => {
    setGrade(event.target.value);
  };

  const currentGradeInfo = gradeData[grade];

  return (
    <Container>
      <h1 className="my-3">School Enrolment</h1>
      <Form>
        <Form.Select id="grade-select" value={grade} onChange={handleChange}>
          <option value={''}>--Select grade--</option>
          <option value={'Grade 1'}>Grade 1</option>
          <option value={'Grade 2'}>Grade 2</option>
          <option value={'Grade 3'}>Grade 3</option>
        </Form.Select>
      </Form>

      {grade && currentGradeInfo && (
        <Card>
          <Card.Body>
            <Card.Title className="fs-3 mb-3">{grade}</Card.Title>
            <Card.Text className="mb-2">
              <strong>Tuition Fee:</strong> {currentGradeInfo.fee}
            </Card.Text>
            <Card.Text>
              <strong>Status:</strong>{' '}
              <span
                className={
                  currentGradeInfo.isOpen ? 'text-success' : 'text-danger'
                }
              >
                {currentGradeInfo.status}
              </span>
            </Card.Text>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}
