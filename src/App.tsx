import React, { useState } from 'react';
import styled from 'styled-components';
import {
  FileJson,
  Eye,
  Trash2,
  BookOpen,
  Tag,
  Award,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  Hash,
  FolderOpen,
  BookMarked,
  FileText,
  ListChecks,
  GraduationCap,
  ChevronDown,
  ChevronRight,
  XCircle
} from 'lucide-react';

// Styled Components
const Container = styled.div`
  max-width: 1400px;
  margin: 0;
  text-align: left;
`;

const Header = styled.div`
  margin-bottom: 2rem;
  text-align: left;
`;

const Title = styled.h1`
  font-size: 2.2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #1a5f4b, #2c8a6e);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  justify-content: flex-start;
`;

const Subhead = styled.div`
  color: #2a5e4c;
  margin-top: 0.5rem;
  border-left: 4px solid #2c8a6e;
  padding-left: 1rem;
  font-size: 0.95rem;
  text-align: left;
`;

const InputCard = styled.div`
  background: white;
  border-radius: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
  border: 1px solid #e2eaf0;
  overflow: hidden;
  text-align: left;
`;

const CardHeader = styled.div`
  background: #fafdfb;
  padding: 1rem 1.8rem;
  font-weight: 600;
  border-bottom: 1px solid #e7f0ea;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  text-align: left;
`;

const StyledTextarea = styled.textarea`
  width: 100%;
  padding: 1.5rem;
  font-family: 'SF Mono', 'Fira Code', monospace;
  font-size: 0.85rem;
  line-height: 1.5;
  border: none;
  resize: vertical;
  background: #fefef9;
  outline: none;
  text-align: left;
  &:focus {
    background: #ffffff;
  }
`;

const ButtonGroup = styled.div`
  padding: 1rem 1.8rem 1.8rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  border-top: 1px solid #ecf3f0;
  justify-content: flex-start;
`;

const Button = styled.button`
  border: none;
  padding: 0.6rem 1.6rem;
  border-radius: 2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${props => props.primary ? '#1c6f55' : '#eef3f0'};
  color: ${props => props.primary ? 'white' : '#1a5f4b'};
  border: ${props => props.primary ? 'none' : '1px solid #cbdcd2'};
  
  &:hover {
    background: ${props => props.primary ? '#0f5742' : '#e2e8f2'};
    transform: translateY(-1px);
  }
`;

const ErrorBanner = styled.div`
  background: #fff4ed;
  border-left: 6px solid #dc7a2c;
  padding: 1rem 1.5rem;
  border-radius: 1rem;
  margin-bottom: 1.8rem;
  color: #b45309;
  font-family: monospace;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-align: left;
`;

const ExamPaper = styled.div`
  background: white;
  border-radius: 1.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  border: 1px solid #e4ede8;
  text-align: left;
`;

const PaperHeader = styled.div`
  background: #fefef7;
  padding: 1.4rem 2rem;
  border-bottom: 3px solid #cfe3d9;
  text-align: left;
`;

const Badge = styled.span`
  background: #eef5f2;
  padding: 0.2rem 1rem;
  border-radius: 2rem;
  font-size: 0.75rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-right: 0.8rem;
  margin-bottom: 0.5rem;
`;

const MetaGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 1rem 0 0.5rem;
  justify-content: flex-start;
`;

const MetaChip = styled.span`
  background: #f3f9f6;
  padding: 0.25rem 1rem;
  border-radius: 2rem;
  color: #2f6b58;
  font-size: 0.8rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
`;

const CaseBlock = styled.div`
  margin: 1.8rem;
  background: white;
  border-radius: 1.2rem;
  border: 1px solid #eaf1ed;
  overflow: hidden;
  text-align: left;
`;

const CaseHeader = styled.div`
  background: #f9fefb;
  padding: 1rem 1.5rem;
  border-bottom: 2px solid #e2f0ea;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  text-align: left;
`;

const CodeInfo = styled.span`
  font-family: monospace;
  font-size: 0.8rem;
  background: #eef3f0;
  padding: 0.2rem 0.8rem;
  border-radius: 2rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`;

const QuestionMain = styled.div`
  padding: 1rem 1.8rem 0.5rem;
  font-size: 0.95rem;
  line-height: 1.5;
  color: #1f3e34;
  text-align: left;
  & p {
    margin-bottom: 0.75rem;
    text-align: left;
  }
`;

const MetaTable = styled.div`
  font-size: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  background: #fbfef9;
  padding: 0.5rem 1rem;
  border-radius: 1.5rem;
  margin: 0 1.5rem 1rem 1.5rem;
  color: #4b6e60;
  align-items: center;
  justify-content: flex-start;
`;

const SubCard = styled.div`
  background: #fefefe;
  margin: 1rem 0;
  border-left: 5px solid #6dbb9b;
  border-radius: 1rem;
  padding: 1.1rem 1.4rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.02);
  text-align: left;
`;

const SubHeader = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 0.5rem;
  font-weight: 700;
  color: #196349;
  align-items: center;
  text-align: left;
`;

const OptionsArea = styled.div`
  margin: 0.8rem 0 0.8rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  text-align: left;
`;

const OptionItem = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: baseline;
  font-size: 0.88rem;
  text-align: left;
`;

const OptionLetter = styled.span`
  font-weight: 700;
  min-width: 28px;
  color: #3f7c64;
`;

const AnswerBox = styled.div`
  background: #eef6f2;
  padding: 0.8rem 1rem;
  border-radius: 0.8rem;
  margin-top: 1rem;
  font-size: 0.85rem;
  border-left: 4px solid #2a9d8f;
  text-align: left;
`;

const TagGroup = styled.div`
  padding: 0 1.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
  justify-content: flex-start;
`;

const StyledTag = styled.span`
  background: #eef2ef;
  padding: 0.2rem 0.7rem;
  border-radius: 2rem;
  font-size: 0.7rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`;

const EmptyState = styled.div`
  padding: 3rem;
  text-align: center;
  color: #658b7a;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const Footer = styled.footer`
  text-align: left;
  margin-top: 2.5rem;
  font-size: 0.7rem;
  color: #97ae9f;
`;

const SubQuestionList = styled.div`
  margin: 0 1rem 1rem 2rem;
  text-align: left;
`;

const FullDetails = styled.div`
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: #4b6e60;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: flex-start;
`;

// Helper functions
const getQuestionHtml = (item) => {
  if (!item) return '';
  if (item.questionHtml) return item.questionHtml;
  if (item.questionText) return `<p>${item.questionText}</p>`;
  if (item.text) return item.text;
  if (typeof item === 'string') return `<p>${item}</p>`;
  return '';
};

const getDisplayText = (val) => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object') {
    if (val.html) return val.html;
    if (val.text) return val.text;
    return JSON.stringify(val);
  }
  return String(val);
};

// Components
const OptionsRenderer = ({ contentItems }) => {
  if (!contentItems || !Array.isArray(contentItems)) return null;
  const optBlock = contentItems.find(c => c.type === 'options');
  if (!optBlock) return null;
  let options = [];
  try {
    options = typeof optBlock.value === 'string' ? JSON.parse(optBlock.value) : optBlock.value;
  } catch(e) { return null; }
  if (!options || !options.length) return null;
  return (
    <OptionsArea>
      {options.map((opt, idx) => {
        let letter = opt.label || opt.id || String.fromCharCode(97+idx);
        let text = opt.text || opt.html || opt.value || '';
        return (
          <OptionItem key={idx}>
            <OptionLetter>{letter}.</OptionLetter>
            <span dangerouslySetInnerHTML={{ __html: getDisplayText(text).slice(0, 500) }} />
          </OptionItem>
        );
      })}
    </OptionsArea>
  );
};

const AnswerRenderer = ({ sub }) => {
  if (!sub) return null;
  const answerHtml = sub.answerHtml || (sub.answer && sub.answer.html);
  const plainAnswer = sub.answer?.value;
  if (!answerHtml && !plainAnswer) return null;
  return (
    <AnswerBox>
      <div style={{ fontWeight: 600, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left' }}>
        <CheckCircle size={14} /> Answer / Explanation
      </div>
      {answerHtml && <div dangerouslySetInnerHTML={{ __html: answerHtml }} />}
      {!answerHtml && plainAnswer && <div><strong>Correct option:</strong> {plainAnswer}</div>}
    </AnswerBox>
  );
};

const SubQuestionDisplay = ({ sub, idx }) => {
  const hasOptions = sub.content && sub.content.some(c => c.type === 'options');
  const subQuestionHtml = sub.questionHtml || (sub.questionText ? `<p>${sub.questionText}</p>` : '');
  return (
    <SubCard>
      <SubHeader>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <HelpCircle size={16} /> Sub‑Question {idx+1} {sub.label && `(${sub.label})`}
        </span>
        <div style={{ display: 'flex', gap: '8px' }}>
          {sub.marks && <StyledTag><Award size={12} /> {sub.marks} marks</StyledTag>}
          {sub.difficulty && <StyledTag><GraduationCap size={12} /> {sub.difficulty}</StyledTag>}
        </div>
      </SubHeader>
      <QuestionMain style={{ padding: '0 0 0.5rem 0' }}>
        {subQuestionHtml ? (
          <div dangerouslySetInnerHTML={{ __html: subQuestionHtml }} />
        ) : (
          <div dangerouslySetInnerHTML={{ __html: getDisplayText(sub.questionText || sub.questionHtml) }} />
        )}
      </QuestionMain>
      {hasOptions && <OptionsRenderer contentItems={sub.content} />}
      <AnswerRenderer sub={sub} />
      {sub.questionType && (
        <FullDetails>
          <StyledTag><FileText size={12} /> Type: {sub.questionType}</StyledTag>
        </FullDetails>
      )}
    </SubCard>
  );
};

const FullExamRenderer = ({ data }) => {
  if (!data) return <EmptyState><FileJson size={48} strokeWidth={1} /> No JSON data loaded</EmptyState>;
  
  let itemsArray = [];
  let rootMeta = {};

  if (data.doctype) rootMeta.doctype = data.doctype;
  if (data.content_description) rootMeta.content_description = data.content_description;
  if (data.total_enriched) rootMeta.total_enriched = data.total_enriched;
  
  if (Array.isArray(data)) {
    itemsArray = data;
  } else if (data.items && Array.isArray(data.items)) {
    itemsArray = data.items;
  } else if (data.subQuestions) {
    itemsArray = [data];
  } else {
    itemsArray = [];
  }
  // 🔥 FILTER OUT NULL ITEMS 🔥
  itemsArray = itemsArray.filter(item => item !== null && item !== undefined);

  if (itemsArray.length === 0 && Object.keys(rootMeta).length === 0) {
    return <EmptyState><AlertCircle size={48} /> No recognizable exam items or metadata found.</EmptyState>;
  }

  let totalSubs = 0;
  itemsArray.forEach(it => {
    if (it.subQuestions) totalSubs += it.subQuestions.length;
    else if (it.questionHtml || it.questionText) totalSubs += 1;
  });

  return (
    <ExamPaper>
      <PaperHeader>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '8px', justifyContent: 'flex-start', textAlign: 'left' }}>
          {rootMeta.doctype && <Badge><BookOpen size={12} /> {rootMeta.doctype}</Badge>}
          {rootMeta.content_description && <Badge><FileText size={12} /> {rootMeta.content_description}</Badge>}
          {rootMeta.total_enriched && <Badge><Hash size={12} /> total_enriched: {rootMeta.total_enriched}</Badge>}
        </div>
        <MetaGrid>
          <MetaChip><FolderOpen size={14} /> Cases / Items: {itemsArray.length}</MetaChip>
          <MetaChip><ListChecks size={14} /> Sub‑questions: {totalSubs}</MetaChip>
        </MetaGrid>
      </PaperHeader>

      {itemsArray.map((item, idx) => {
        const hasSub = item.subQuestions && item.subQuestions.length > 0;
        const mainHtml = getQuestionHtml(item);
        const answerHtmlTop = item.answerHtml || (item.answer && item.answer.html);
        
        return (
          <CaseBlock key={idx}>
            <CaseHeader>
              <div>
                <strong style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <BookMarked size={18} /> {item.questionCode || `Item ${idx+1}`}
                </strong>
                {item.questionType && <CodeInfo><FileText size={12} /> {item.questionType}</CodeInfo>}
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {item.marks && <StyledTag><Award size={12} /> Total marks: {item.marks}</StyledTag>}
                {item.difficulty && <StyledTag><GraduationCap size={12} /> {item.difficulty}</StyledTag>}
                {item.negativeMarks !== undefined && item.negativeMarks !== 0 && (
                  <StyledTag><XCircle size={12} /> Neg. marks: {item.negativeMarks}</StyledTag>
                )}
              </div>
            </CaseHeader>
            
            <MetaTable>
              {item.examId && <span><FileJson size={12} /> Exam: {item.examId}</span>}
              {item.sectionId && <span><FolderOpen size={12} /> Section: {item.sectionId}</span>}
              {item.questionNo !== undefined && <span><Hash size={12} /> Q.No: {item.questionNo}</span>}
              {item._id && <span><Tag size={12} /> ID: {item._id}</span>}
              {item.questionCode && <span><BookMarked size={12} /> Code: {item.questionCode}</span>}
            </MetaTable>

            {mainHtml && (
              <QuestionMain>
                <div dangerouslySetInnerHTML={{ __html: mainHtml }} />
              </QuestionMain>
            )}

            {answerHtmlTop && !hasSub && (
              <AnswerBox style={{ margin: '0 1.5rem 1rem 1.5rem' }}>
                <div style={{ fontWeight: 600, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left' }}>
                  <CheckCircle size={14} /> Main Answer / Explanation
                </div>
                <div dangerouslySetInnerHTML={{ __html: answerHtmlTop }} />
              </AnswerBox>
            )}

            {item.tags && item.tags.length > 0 && (
              <TagGroup>
                {item.tags.map((tag, i) => <StyledTag key={i}><Tag size={10} /> {tag}</StyledTag>)}
              </TagGroup>
            )}

            {hasSub && (
              <SubQuestionList>
                {item.subQuestions.map((sub, sIdx) => (
                  <SubQuestionDisplay key={sIdx} sub={sub} idx={sIdx} />
                ))}
              </SubQuestionList>
            )}
          </CaseBlock>
        );
      })}
      {itemsArray.length === 0 && <EmptyState>No question items found in the provided JSON structure.</EmptyState>}
    </ExamPaper>
  );
};

// Main App Component
const App = () => {
  const [jsonInput, setJsonInput] = useState('');
  const [parsedData, setParsedData] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    setError('');
    const raw = jsonInput.trim();
    if (!raw) {
      setError('Please paste JSON data before preview.');
      setParsedData(null);
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      setParsedData(parsed);
    } catch (err) {
      setError(`Invalid JSON: ${err.message}`);
      setParsedData(null);
    }
  };

  const handleClear = () => {
    setJsonInput('');
    setParsedData(null);
    setError('');
  };

  return (
    <Container>
      <Header>
        <Title>
          <Eye size={32} /> Exam JSON Visualizer
        </Title>
      </Header>

      <InputCard>
        <CardHeader>
          <span><FileJson size={16} /> Paste your JSON (case scenarios / audit papers)</span>
          <span style={{ fontSize: '0.7rem', color: '#6c8f7e' }}>Supports nested subQuestions, options, HTML content</span>
        </CardHeader>
        <StyledTextarea 
          rows="10" 
          placeholder='Paste your JSON here (e.g., from CASE AUDIT_final.json, input1_final.json, or any exam JSON)&#10;Example root: {"doctype":"...","items":[...]} or array of cases'
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
        />
        <ButtonGroup>
          <Button primary onClick={handleSubmit}>
            <Eye size={16} /> Generate Full Preview
          </Button>
          <Button onClick={handleClear}>
            <Trash2 size={16} /> Clear
          </Button>
        </ButtonGroup>
      </InputCard>

      {error && (
        <ErrorBanner>
          <AlertCircle size={18} /> {error}
        </ErrorBanner>
      )}

      {parsedData && <FullExamRenderer data={parsedData} />}

      {!parsedData && !error && jsonInput.trim() !== '' && (
        <ExamPaper style={{ padding: '2rem', textAlign: 'left', background: '#fffdf5' }}>
          <EmptyState style={{ padding: '1rem' }}>
            <Eye size={32} /> Click "Generate Full Preview" to see all JSON fields in exam format.
          </EmptyState>
        </ExamPaper>
      )}
      
      {!parsedData && !error && jsonInput.trim() === '' && (
        <ExamPaper style={{ padding: '2rem', textAlign: 'left', background: '#fafefc' }}>
          <EmptyState style={{ padding: '1rem' }}>
            <FileJson size={48} strokeWidth={1} />
            <div>Paste your audit/accounting JSON file.</div>
            <div style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
              The visualizer will show: doctype, examId, sectionId, questionNo, questionCode, questionType, marks, tags, <strong>questionHtml</strong>, answerHtml, content & sub-questions with answers & options.
            </div>
          </EmptyState>
        </ExamPaper>
      )}
      
      <Footer>
        ✅ Displays every field – root metadata + case items + sub‑questions + answer HTML + options + negative marks. Prioritizes questionHtml over questionText.
      </Footer>
    </Container>
  );
};

export default App;